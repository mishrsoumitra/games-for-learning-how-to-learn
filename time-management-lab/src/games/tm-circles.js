/* Time Management Lab — game: Twelve circles with special edges.
   Remembering to do something later, with and without a reminder
   (Gilbert 2015; Gilbert and others 2020; Engeler & Gilbert 2020). */
const GAME = {
  id: 'tm-circles',
  title: 'Twelve circles with special edges',
  kind: 'A dragging game',
  time: 'About 5 minutes',
  needs: 'One finger',
  does: 'Drag twelve numbered circles to the bottom of a box, in order. Four of them have to go to a different edge, and you have to remember which. In some rounds you may set yourself a reminder.',
  card: 'Drag twelve numbered circles to the bottom of a box, in order. Four of them have to go to a different edge, and you have to remember which.',
  steps: [
    'Twelve circles are in a box. Drag circle 1 to the bottom edge, then circle 2, then 3, and so on.',
    'Before each round we tell you four special circles, such as "5 goes to the left edge". When the turn of a special circle comes, drag it to its own edge.',
    'In three rounds you have only your memory. In three rounds you can first move the special circles next to their edges, as a reminder.'
  ],
  N: 12, T: 4, ROUNDS: 6,
  EDGE: { left: 'left', top: 'top', right: 'right' },
  css: `.cc{display:flex;flex-direction:column;gap:12px;align-items:center}
  .cc-cap{font-size:15px;line-height:1.45;text-align:center;min-height:44px;max-width:460px;color:var(--ink-2)}
  .cc-cap b{color:var(--ink)}
  .cc-box{position:relative;width:min(100%,430px,58vh);aspect-ratio:1;border:2px solid var(--hairline-2);border-radius:8px;background:var(--ground);touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden}
  .cc-box::before{content:"";position:absolute;inset:0;border:14px solid transparent;border-left-color:rgba(47,111,214,.22);border-top-color:rgba(212,163,23,.28);border-right-color:rgba(123,85,238,.22);border-bottom-color:var(--surface-2);pointer-events:none}
  .cc-lab{position:absolute;font-size:10px;letter-spacing:.12em;text-transform:uppercase;font-weight:650;color:var(--muted);pointer-events:none}
  .cc-lab.l{left:1px;top:50%;transform:rotate(-90deg) translate(-50%,0);transform-origin:left top} .cc-lab.t{top:0;left:50%;transform:translateX(-50%)}
  .cc-lab.r{right:1px;top:50%;transform:rotate(90deg) translate(50%,0);transform-origin:right top} .cc-lab.b{bottom:0;left:50%;transform:translateX(-50%)}
  .cc-c{position:absolute;width:11.5%;aspect-ratio:1;margin:-5.75% 0 0 -5.75%;border-radius:50%;background:#F2C230;color:#16191D;display:grid;place-items:center;font-size:clamp(13px,4cqw,18px);font-weight:650;cursor:grab;touch-action:none;border:1.5px solid rgba(0,0,0,.25)}
  .cc-c.drag{cursor:grabbing;z-index:3;box-shadow:0 4px 12px rgba(0,0,0,.3)}
  .cc-c.locked{cursor:default}
  .cc-list{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
  .cc-list span{padding:6px 10px;border-radius:8px;background:var(--accent-soft);color:var(--accent-ink);font-weight:550;font-size:15px}`,
  async round(g, n, remind) {
    const N = this.N, edges = ['left', 'top', 'right'];
    /* four special circles, never circle 1 or 2, never two in a row */
    let ts; do { ts = shuffle(Array.from({ length: N - 2 }, (_, i) => i + 3)).slice(0, this.T).sort((a, b) => a - b); } while (ts.some((v, i) => i && v - ts[i - 1] < 2));
    const want = {}; const es = shuffle(['left', 'top', 'right', pick(edges)]); ts.forEach((t, i) => { want[t] = es[i]; });
    const list = `<div class="cc-list">${ts.map(t => `<span>${t} goes to the ${want[t]} edge</span>`).join('')}</div>`;
    await g.say({ eyebrow: `Round ${n} of ${this.ROUNDS} · ${remind ? 'You may set reminders' : 'Only your memory'}`, title: 'The four special circles in this round', body: list + (remind ? '<p>On the next screen this list stays until you press Start. Before you press it, <b>drag each special circle next to its edge</b>. Its place will remind you later.</p>' : '<p>Learn them now. On the next screen the list is gone, and you can move only the circle whose turn it is.</p>'), btn: remind ? 'Go to the box' : 'I have learnt them. Start' });
    g.html(`<div class="cc"><div class="cc-cap" id="ccCap"></div><div class="cc-box" id="ccBox"><span class="cc-lab l">left</span><span class="cc-lab t">top</span><span class="cc-lab r">right</span><span class="cc-lab b">bottom</span></div><div class="controls" id="ccCtl"></div></div>`);
    const box = $('#ccBox'), cap = $('#ccCap'), pos = [];
    for (let i = 1; i <= N; i++) { let p, tries = 0; do { p = [0.2 + Math.random() * 0.6, 0.2 + Math.random() * 0.6]; tries++; } while (tries < 200 && pos.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.14)); pos.push(p); }
    const els = {}; let phase = remind ? 'setup' : 'go', next = 1, finish = null; const res = [];
    const place = i => { els[i].style.left = pos[i - 1][0] * 100 + '%'; els[i].style.top = pos[i - 1][1] * 100 + '%'; };
    const zone = p => p[0] < 0.1 ? 'left' : p[0] > 0.9 ? 'right' : p[1] < 0.1 ? 'top' : p[1] > 0.9 ? 'bottom' : null;
    const caption = () => { cap.innerHTML = phase === 'setup' ? list : `Drag circle <b>${next}</b> to the bottom edge, or to its own edge if it is special.`; };
    const drop = (i, z) => {
      if (phase !== 'go' || i !== next || !z) return false;
      if (want[i]) res.push({ circle: i, want: want[i], went: z, ok: z === want[i] });
      els[i].remove(); next++; g.progress((n - 1 + (next - 1) / N) / this.ROUNDS);
      if (next > N) finish(); else { caption(); lock(); }
      return true;
    };
    const lock = () => { for (let i = next; i <= N; i++) if (els[i]) els[i].classList.toggle('locked', phase === 'go' && i !== next); };
    for (let i = 1; i <= N; i++) {
      const el = document.createElement('div'); el.className = 'cc-c'; el.textContent = i; box.appendChild(el); els[i] = el; place(i);
      el.addEventListener('pointerdown', e => {
        if (phase === 'go' && i !== next) return;
        e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('drag');
        const mv = ev => { const r = box.getBoundingClientRect(); pos[i - 1] = [clamp((ev.clientX - r.left) / r.width, 0.04, 0.96), clamp((ev.clientY - r.top) / r.height, 0.04, 0.96)]; place(i); };
        const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.classList.remove('drag'); drop(i, zone(pos[i - 1])); };
        el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      });
    }
    const C = g.circ = { phase, remind, want, next: () => next, drop: (i, z) => drop(i, z), setReminder: (i, z) => { pos[i - 1] = z === 'left' ? [0.13, pos[i - 1][1]] : z === 'right' ? [0.87, pos[i - 1][1]] : [pos[i - 1][0], 0.13]; place(i); } };
    caption();
    let used = 0;
    if (remind) {
      $('#ccCtl').innerHTML = '<button class="btn btn-primary" id="ccStart">I have set my reminders. Start</button>';
      await g.ask(done => $('#ccStart').addEventListener('click', done));
      used = ts.filter(t => { const p = pos[t - 1]; return (want[t] === 'left' && p[0] < 0.3) || (want[t] === 'right' && p[0] > 0.7) || (want[t] === 'top' && p[1] < 0.3); }).length;
      $('#ccCtl').innerHTML = ''; phase = C.phase = 'go'; caption();
    }
    lock();
    await g.ask(done => { finish = done; });
    g.circ = null;
    return { remind, hits: res.filter(r => r.ok).length, of: this.T, remindersSet: used, detail: res.map(r => `${r.circle}:${r.want}>${r.went}`).join(' ') };
  },
  async play(g) {
    await g.say({ eyebrow: 'How to play', title: 'Drag the circles out of the box, in order', body: '<p>Twelve yellow circles are numbered 1 to 12. Drag circle 1 to the <b>bottom</b> edge and it goes away. Then circle 2, then 3, and so on.</p><p>In every round four circles are special. A special circle has to go to the <b>left</b>, <b>top</b> or <b>right</b> edge when its turn comes. We tell you which ones before the round starts.</p>', btn: 'Try one short round' });
    g.status('Practice'); const keepN = this.N, keepT = this.T; this.N = 6; this.T = 1;
    await this.round(g, 1, false); this.N = keepN; this.T = keepT;
    const guess = await g.number({ eyebrow: 'One question before the game', title: 'With only your memory, how many special circles out of 12 will you send to its own edge?', body: '<p>You will play three rounds with only your memory. Each round has four special circles, so there are 12 in all.</p>', unit: 'out of 12', min: 0, max: 12 });
    const plan = Math.random() < 0.5 ? [false, true, true, false, false, true] : [true, false, false, true, true, false], rounds = [];
    for (let i = 0; i < this.ROUNDS; i++) { g.status(`Round ${i + 1} of ${this.ROUNDS}`); rounds.push(await this.round(g, i + 1, plan[i])); }
    const sum = f => { const R = rounds.filter(r => r.remind === f); return R.reduce((s, r) => s + r.hits, 0) / R.reduce((s, r) => s + r.of, 0); };
    return { guessFromMemory: guess, memory: round(sum(false), 3), reminders: round(sum(true), 3), remindersSet: rounds.filter(r => r.remind).reduce((s, r) => s + r.remindersSet, 0), rounds: rounds.map(r => `${r.remind ? 'R' : 'M'} ${r.hits}/${r.of} [${r.detail}]`) };
  },
  verdict(d) {
    return { showed: d.reminders > d.memory, line: `With only your memory you sent ${pct(d.memory)} of the special circles to their own edge. With reminders you sent ${pct(d.reminders)}.` };
  },
  result(d) {
    const g12 = d.guessFromMemory / 12, diff = d.memory - g12;
    return `
    <div class="block"><h3>Special circles that went to their own edge</h3>
      ${vsBars([{ label: 'With only your memory', you: d.memory, pub: 0.523, max: 1, fmt: pct, publabel: 'Gilbert and others' }, { label: 'With reminders', you: d.reminders, pub: 0.94, max: 1, fmt: pct, publabel: 'Gilbert and others' }], { pub: 'Gilbert and others (2020): 10 special circles among 25, which is harder than your game' })}
      <div class="reading"><p>You set ${d.remindersSet} of the 12 reminders that you could have set. ${d.reminders > d.memory ? 'With a reminder, the circle itself told you where it had to go, so you did not have to carry it in your head.' : 'In your data the reminders did not beat your memory this time. With four special circles some people can hold all of them; in the study there were ten.'}</p></div></div>
    <div class="block"><h3>Your guess about your own memory</h3>
      ${vsBars([{ label: 'What you said you would get from memory', you: g12, pub: d.memory, max: 1, fmt: pct, publabel: 'what you really got' }], { you: 'Your guess before the game', pub: 'What you really got from memory' })}
      <div class="reading">
        <p>${Math.abs(diff) < 0.09 ? 'Your guess about your own memory was close.' : diff > 0 ? 'You did better from memory than you had guessed. In the studies this is the usual mistake: people trust their memory too little, and so they set more reminders than they need.' : 'You did worse from memory than you had guessed.'}</p>
        <p><strong>What this means for your own day.</strong> "I will remember to submit the form after the lab" is a special circle. You are busy with other circles until its turn comes, and then it goes to the bottom with the rest. The moment you think "I must do this later", put something where you will run into it at the right time: the form on top of your laptop, an alarm with the name of the job, a note on the door.</p>
        <p>A reminder works when you meet it at the moment you have to act. A long list that you look at once in the morning is not that.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You had a plan to do something later ("when circle 7 comes, send it to the top"), and you were kept busy until then. Researchers call the memory for such plans <b>prospective memory</b>. We compared how many plans you carried out from memory with how many you carried out when you had left yourself a reminder in the box.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Gilbert (2015)</b> built this task and tested 1,196 people on the internet. People set more reminders when they had three special circles than when they had one, and more when they expected to be interrupted. People who set reminders carried out more of their plans. When reminders were not allowed, an interruption made people forget more.</li>
      <li><b>Gilbert and others (2020)</b> used a harder version with 10 special circles among 25. From memory people got 52.3% right. With reminders they got 94.0%.</li>
      <li>In the same study people could choose: full points for using memory, or fewer points for using reminders. They chose reminders more often than was best for their score. They did so because they believed their memory was worse than it was.</li>
      <li><b>Engeler and Gilbert (2020)</b> repeated it with 116 people and a plan written down in advance: about 50% to 56% from memory, about 96% with reminders, and again people trusted their memory too little.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, several times, with the plan written down in advance. The gain from reminders is very large every time.</span></div>
      <div class="status-row"><b>Challenged</b><span>We found no study against it. The studies found that people use reminders too much, not too little, when both ways are possible. That is a small cost next to forgetting.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds. It is one of the strongest results in this lab.</span></div>
    </div></section>
  <section><h2>What about to-do lists and the Eisenhower matrix?</h2>
    <p>We looked for experiments which show that keeping a to-do list, sorting jobs into urgent and important, or blocking time in a calendar makes people get more done. We did not find any. These may well help, but nobody has tested them as named methods. What has been tested is the reminder that you meet at the right moment, and that is this game.</p></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Gilbert, S. J. (2015). Strategic offloading of delayed intentions into the external environment. <em>Quarterly Journal of Experimental Psychology, 68</em>, 971–992. Read in full.</li>
      <li>Gilbert, S. J., and others (2020). Optimal use of reminders: metacognition, effort, and cognitive offloading. <em>Journal of Experimental Psychology: General, 149</em>, 501–517. Read in full.</li>
      <li>Engeler, N. C., and Gilbert, S. J. (2020). The effect of metacognitive training on confidence and strategic reminder setting. <em>PLoS ONE, 15</em>. Read in full.</li>
      <li>Gilbert, S. J., and others (2023). Outsourcing memory to external tools. <em>Psychonomic Bulletin and Review</em>. Abstract only.</li>
      <li>What is the lab's own: 12 circles with 4 special ones, six rounds, a list to learn before the round, and the question about your own memory.</li>
    </ul></section>`
};
