/* Time Management Lab — game: Follow the dot and brake.
   Doing a second task while you track and react (Strayer & Johnston 2001; Caird and others 2008). */
const GAME = {
  id: 'tm-follow-and-brake',
  title: 'Follow the dot and brake',
  kind: 'Two things at once',
  time: 'About 4 minutes',
  needs: 'You will count aloud',
  does: 'Keep your finger or your mouse on a moving dot. When the dot turns into a red square, brake. You do this four times: twice with nothing else to do, and twice while you count backwards aloud.',
  card: 'Keep your finger on a moving dot and brake when it turns into a red square. Then do the same while you count backwards aloud.',
  steps: [
    'A dot moves around a box. Keep your finger or your mouse pointer on it all the time.',
    'When the dot turns into a <b>red square</b>, press the Brake button, or the space bar. When it only turns <b>green</b>, do nothing.',
    'In two of the four rounds you also count backwards in threes, aloud. Sit where you can speak.'
  ],
  SECS: 30,
  css: `.fb-wrap{display:flex;flex-direction:column;gap:12px;align-items:stretch}
  .fb-cap{font-size:16px;font-weight:550;text-align:center;min-height:26px}
  .fb-area{position:relative;height:min(46vh,320px);border:1px solid var(--hairline-2);border-radius:12px;background:var(--ground);overflow:hidden;touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none}
  .fb-dot{position:absolute;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:var(--ink-2);will-change:transform}
  .fb-dot.red{background:#D63A2A;border-radius:4px} .fb-dot.green{background:#2E9E5B}
  .fb-brake{min-height:72px;border-radius:8px;border:1.5px solid var(--hairline-2);background:var(--ground);color:var(--ink);font-size:20px;font-weight:650;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
  .fb-brake:active{background:var(--bad-soft)}`,
  async drive(g, n, dual, start) {
    g.html(`<div class="fb-wrap"><div class="fb-cap">${dual ? `Count backwards in threes from ${start}, aloud: ${start}, ${start - 3}, ${start - 6} …` : 'Only follow the dot and brake.'}</div><div class="fb-area" id="fbArea"><div class="fb-dot" id="fbDot"></div></div><button class="fb-brake" id="fbBrake">Brake <kbd>Space</kbd></button><div class="timebar"><i id="fbBar"></i></div></div>`);
    const area = $('#fbArea'), dot = $('#fbDot'), total = this.SECS * 1000;
    const ph = [Math.random() * 6, Math.random() * 6, Math.random() * 6, Math.random() * 6];
    const S = { pos: [0, 0], sig: null, dual, px: null, py: null, errSum: 0, errN: 0, offN: 0, sigs: [], stray: 0, done: false };
    g.drive = S;
    const rect = () => area.getBoundingClientRect();
    S.move = (x, y) => { S.px = x; S.py = y; };
    const pm = e => { const r = rect(); S.move(e.clientX - r.left, e.clientY - r.top); };
    area.addEventListener('pointermove', pm); area.addEventListener('pointerdown', pm);
    S.brake = () => {
      const t = now(), s = S.sigs[S.sigs.length - 1];
      if (s && s.rt == null && t - s.at < 1500) { s.rt = Math.round(t - s.at); } else S.stray++;
    };
    $('#fbBrake').addEventListener('pointerdown', e => { e.preventDefault(); S.brake(); });
    const off = g.keys(e => { if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); if (!e.repeat) S.brake(); } });
    const bar = $('#fbBar'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${total}ms linear`; bar.style.width = '0%';
    const t0 = now(); let nextSig = 2200 + Math.random() * 1200, sigOff = 0, reds = 0, greens = 0;
    await g.ask(done => {
      const stop = g.onCleanup(() => { S.done = true; });
      const tick = () => {
        if (S.done) return;
        const t = now() - t0, r = rect(), w = r.width, h = r.height, k = t / 1000;
        const x = w / 2 + (w / 2 - 40) * (0.62 * Math.sin(0.9 * k + ph[0]) + 0.38 * Math.sin(2.1 * k + ph[1]));
        const y = h / 2 + (h / 2 - 40) * (0.62 * Math.sin(1.15 * k + ph[2]) + 0.38 * Math.sin(1.7 * k + ph[3]));
        S.pos = [x, y]; dot.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        if (S.px != null && t > 1000) { const e = Math.hypot(S.px - x, S.py - y); S.errSum += e; S.errN++; if (e > 44) S.offN++; }
        if (t >= nextSig && t < total - 1600) {
          /* 8 signals a round on average, 5 red for every 3 green */
          const red = reds - greens * 5 / 3 > 1 ? false : greens * 5 / 3 - reds > 2 ? true : Math.random() < 0.625;
          red ? reds++ : greens++;
          S.sig = red ? 'red' : 'green'; dot.className = 'fb-dot ' + S.sig; S.sigs.push({ red, at: now(), rt: null });
          sigOff = t + 650; nextSig = t + 2300 + Math.random() * 1800;
        }
        if (S.sig && t >= sigOff) { S.sig = null; dot.className = 'fb-dot'; }
        g.progress((n - 1) / 4 + t / total / 4);
        if (t >= total) { S.done = true; stop(); done(); return; }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    off(); g.drive = null;
    const red = S.sigs.filter(s => s.red), hits = red.filter(s => s.rt != null);
    return { reds: red.length, missed: red.length - hits.length, rts: hits.map(s => s.rt), falseBrakes: S.sigs.filter(s => !s.red && s.rt != null).length + S.stray, off: S.errN ? round(S.offN / S.errN, 3) : null, dist: S.errN ? Math.round(S.errSum / S.errN) : null };
  },
  async play(g) {
    await g.say({ eyebrow: 'How to play', title: 'Follow the dot, and brake at a red square', body: `<p>A grey dot will move around a box. Keep your finger on it, or your mouse pointer. Use your other hand for the Brake button or the space bar.</p><ul><li>The dot turns into a <b>red square</b>: brake as fast as you can.</li><li>The dot turns <b>green</b> and stays round: do nothing.</li></ul><p>There are four rounds of ${this.SECS} seconds.</p>`, btn: 'Go on' });
    const plan = [false, true, true, false], rounds = [], starts = shuffle([301, 412, 523, 634]);
    const counted = [];
    for (let i = 0; i < 4; i++) {
      const dual = plan[i], st = starts[i];
      await g.say({ eyebrow: `Round ${i + 1} of 4`, title: dual ? `Follow the dot, and count backwards from ${st}` : 'Only follow the dot and brake', body: dual ? `<p>While you follow the dot, count backwards in threes, <b>aloud</b>: ${st}, ${st - 3}, ${st - 6}, and so on. Don't stop counting, and don't stop following.</p><p>At the end we will ask you which number you reached.</p>` : '<p>In this round you have nothing else to do. Keep your finger on the dot and brake at every red square.</p>', btn: `Start round ${i + 1}` });
      g.status(`Round ${i + 1} of 4`); await g.countdown(dual ? `Count from ${st}` : 'Only follow and brake');
      const r = await this.drive(g, i + 1, dual, st); r.dual = dual; rounds.push(r);
      if (dual) { const reached = await g.number({ eyebrow: `Round ${i + 1} of 4`, title: 'Which number did you reach?', body: `<p>You started from ${st}.</p>`, min: 0, max: st, unit: '' }); counted.push(Math.max(0, Math.round((st - reached) / 3))); }
    }
    const sum = dual => { const R = rounds.filter(r => r.dual === dual), rts = R.flatMap(r => r.rts), reds = R.reduce((s, r) => s + r.reds, 0); return { brake: rts.length ? Math.round(med(rts)) : null, missed: reds ? round(R.reduce((s, r) => s + r.missed, 0) / reds, 3) : null, reds, falseBrakes: R.reduce((s, r) => s + r.falseBrakes, 0), offDot: round(avg(R.map(r => r.off).filter(v => v != null)), 3) }; };
    return { alone: sum(false), counting: sum(true), countedSteps: counted };
  },
  verdict(d) {
    const dr = (d.counting.brake || 0) - (d.alone.brake || 0), dm = d.counting.missed - d.alone.missed;
    if (d.alone.brake == null || d.counting.brake == null) return { showed: dm > 0, line: `While counting you missed ${pct(d.counting.missed)} of the red squares. With nothing else to do you missed ${pct(d.alone.missed)}.` };
    return { showed: dr >= 40 || dm >= 0.1, line: `While you counted, you braked ${dr >= 0 ? dr + ' ms later' : -dr + ' ms sooner'}, and you missed ${pct(d.counting.missed)} of the red squares against ${pct(d.alone.missed)}.` };
  },
  result(d) {
    const ms = v => v + ' ms', dr = (d.counting.brake || 0) - (d.alone.brake || 0);
    return `
    <div class="block"><h3>How fast you braked</h3>
      ${vsBars([{ label: 'Only following and braking', you: d.alone.brake, pub: null, max: 1500, fmt: ms }, { label: 'While counting backwards', you: d.counting.brake, pub: null, max: 1500, fmt: ms }], { pub: false })}
      ${vsBars([{ label: 'Extra time to brake with a second task', you: Math.max(dr, 0), pub: 250, max: Math.max(500, dr) * 1.05, fmt: ms, publabel: 'Caird and others' }], { pub: 'Caird and others (2008): 33 studies of drivers on the phone' })}</div>
    <div class="block"><h3>Red squares you missed, and time off the dot</h3>
      ${vsBars([
        { label: 'Missed, only following', you: d.alone.missed, pub: null, max: 1, fmt: pct }, { label: 'Missed, while counting', you: d.counting.missed, pub: null, max: 1, fmt: pct },
        { label: 'Finger off the dot, only following', you: d.alone.offDot, pub: null, max: 1, fmt: pct }, { label: 'Finger off the dot, while counting', you: d.counting.offDot, pub: null, max: 1, fmt: pct }
      ], { pub: false })}
      <div class="reading">
        <p>You counted back ${d.countedSteps.join(' and ')} steps in the two rounds. Your eyes were on the dot the whole time, and your hands were free. Only your mind was busy with something else, and that was enough to change your braking.</p>
        <p>In Strayer and Johnston (2001), people on a phone missed more than twice as many signals. The exact figures are only in a graph in the paper, so there is no grey bar for them here.</p>
        <p>You saw about ${d.alone.reds} red squares in each condition, so read your numbers as a rough picture.</p>
        <p><strong>What this means for your own day.</strong> We tell ourselves that we can listen to a lecture and reply to a message "at the same time", because one needs the ears and the other needs the thumbs. But both need the same mind. In the driving studies, a hands-free phone was as bad as a phone in the hand, and listening to the radio cost nothing, because listening without having to answer does not need the same thinking.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You did one job with your eyes and hands (follow and brake), and in half of the rounds a second job with your voice and your mind (count backwards). The two jobs don't use the same body parts. We wanted to see if the second job still slows the first.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Strayer and Johnston (2001)</b> gave 48 people the job you had: follow a moving target with a joystick and react to red lights but not green ones. When they talked on a phone at the same time, they missed more than twice as many red lights, and they reacted more slowly to the ones they saw.</li>
      <li>A phone held in the hand and a hands-free phone were equally bad. Listening to the radio or to an audiobook cost nothing.</li>
      <li><b>Caird and others (2008)</b> combined 33 studies with about 2,000 drivers. Talking on a phone added 0.25 seconds to the reaction time, on real roads, in simulators and in laboratories alike.</li>
      <li><b>Pashler (1994)</b> reviewed many simple experiments with two quick decisions close together. The second decision always waits for the first. He called it a "stubborn bottleneck".</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. The summary of 33 driving studies is the proof. The bottleneck for two quick decisions was also found again in the laboratory and on the internet (Sauter and others, 2022).</span></div>
      <div class="status-row"><b>Challenged</b><span>With a very large amount of practice on the same two simple tasks, the cost can become small. One claim is not confirmed: that 2.5% of people are "supertaskers" with no cost at all (Watson and Strayer, 2010). No other group has repeated it.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds.</span></div>
    </div></section>
  <section><h2>What about a laptop or a phone in class?</h2>
    <ul>
      <li>In Sana, Weston and Cepeda (2013), 40 students took notes on a laptop in a lecture. Those who also did small jobs on the internet scored 55% on the test, against 66%. In a second experiment, students who could only <b>see</b> another student's screen scored 56% against 73%.</li>
      <li>Kuznekoff and Titsworth (2013) found that students who did not use their phone wrote 62% more in their notes.</li>
      <li>These were small studies, with 38 to 47 students each. The direction has been found many times, so we count it as holding in part.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Strayer, D. L., and Johnston, W. A. (2001). Driven to distraction. <em>Psychological Science, 12</em>, 462–466. Read in full. Its means are in graphs, so no figure from it is drawn here.</li>
      <li>Caird, J. K., and others (2008). A meta-analysis of the effects of cell phones on driver performance. <em>Accident Analysis and Prevention, 40</em>, 1282–1293. Abstract only.</li>
      <li>Pashler, H. (1994). Dual-task interference in simple tasks. <em>Psychological Bulletin, 116</em>, 220–244. Abstract only.</li>
      <li>Sana, F., Weston, T., and Cepeda, N. J. (2013). <em>Computers and Education, 62</em>, 24–31. Read in full.</li>
      <li>Kuznekoff, J. H., and Titsworth, S. (2013). <em>Communication Education, 62</em>, 233–252. Read in full.</li>
      <li>Watson and Strayer (2010); Sauter and others (2022). Abstract or listing only.</li>
      <li>What is the lab's own: a finger or mouse in place of a joystick, counting backwards in threes in place of a phone conversation, and rounds of 30 seconds.</li>
    </ul></section>`
};
