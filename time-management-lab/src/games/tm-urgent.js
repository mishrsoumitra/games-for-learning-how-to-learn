/* Time Management Lab — game: Two job offers.
   The mere urgency effect (Zhu, Yang & Hsee 2018; independent replication by Mills, Cubitt & Starmer 2026). */
const GAME = {
  id: 'tm-urgent',
  title: 'Two job offers',
  kind: 'Choose, then work',
  time: 'About 2 minutes',
  needs: 'Two fingers',
  does: 'You earn points by doing a small job. Twice, you get two job offers and you can take only one. Read both offers, choose one, and do the job.',
  card: 'You earn points by doing a small job. Twice, you get two offers and you can take only one. Choose, and do the job.',
  steps: [
    'You see two job offers. Each one says how many points it pays.',
    'You take one offer. The job is the same for every offer: check 10 small additions.',
    'You do this twice. Try to earn as many points as you can.'
  ],
  LOW: 6, HIGH: 10, WINDOW: 60,
  css: `.uo{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .uo button{display:flex;flex-direction:column;gap:8px;align-items:flex-start;text-align:left;padding:16px;border-radius:12px;border:1.5px solid var(--hairline-2);background:var(--ground);color:var(--ink);cursor:pointer;min-height:150px;touch-action:manipulation}
  .uo button:hover{background:var(--bg-subtle-primary-hover)}
  .uo .pts{font-size:32px;line-height:1;font-weight:650}
  .uo .pts small{font-size:14px;font-weight:500;color:var(--muted)}
  .uo .when{font-size:14px;line-height:1.4;color:var(--ink-2)}
  .uo .when.hot{color:var(--bad);font-weight:650}
  @media (max-width:420px){.uo{grid-template-columns:1fr}.uo button{min-height:110px}}`,
  make() { const a = 3 + rnd(7), b = 3 + rnd(7), ok = Math.random() < 0.5, shown = ok ? a + b : a + b + pick([-2, -1, 1, 2]); return { text: `${a} + ${b} = ${shown}`, ans: ok ? 'L' : 'R' }; },
  async offer(g, n, timed) {
    const lowFirst = Math.random() < 0.5, t0 = now();
    const card = (pts, low) => `<button data-v="${low ? 'low' : 'high'}" id="${low ? 'uoLow' : 'uoHigh'}"><span class="eyebrow">Job ${low === lowFirst ? 'A' : 'B'}</span><span class="pts">${pts} <small>points</small></span><span class="when${timed && low ? ' hot' : ''}">${timed ? (low ? `This offer closes in <span id="uoClock">${this.WINDOW}</span> seconds.` : 'This offer is open for the whole day.') : 'Check 10 additions.'}</span>${timed ? '<span class="when">Check 10 additions.</span>' : ''}</button>`;
    g.html(`<div class="q-eyebrow">Offer ${n} of 2</div><h2 class="q-title">Which job do you take?</h2><div class="q-body"><p>Both jobs are the same work and take about 20 seconds. You can take only one.</p></div><div class="uo">${lowFirst ? card(this.LOW, true) + card(this.HIGH, false) : card(this.HIGH, false) + card(this.LOW, true)}</div>`);
    g.expectSel = '#uoHigh'; g.expectAlt = '#uoLow'; g.expectTick = (g.expectTick || 0) + 1; g.botSlow = 600;
    let iv = 0; if (timed) { iv = setInterval(() => { const c = $('#uoClock'); if (c) c.textContent = Math.max(0, this.WINDOW - Math.floor((now() - t0) / 1000)); }, 250); g.onCleanup(() => clearInterval(iv)); }
    const v = await g.ask(done => $$('.uo button').forEach(b => b.addEventListener('click', () => done(b.dataset.v))));
    clearInterval(iv); g.expectSel = null;
    return { pick: v, seconds: round((now() - t0) / 1000, 1) };
  },
  async job(g, n, pts) {
    g.pad({ left: 'Right', right: 'Wrong' });
    let done = 0;
    while (done < 10) { const it = this.make(); g.show(`${done + 1} of 10 · this job pays ${pts} points`, `<span style="font-size:.6em">${it.text}</span>`); g.expect = it.ans; const r = await g.respond(); if (r.side === it.ans) { done++; g.feedback(''); } else g.feedback('Mistake. Here is another one.', 'bad'); g.progress((n - 1) / 2 + 0.2 + done / 10 * 0.3); }
  },
  async play(g) {
    await g.say({ eyebrow: 'How to play', title: 'Earn as many points as you can', body: '<p>The job is to check 10 small additions: press <b>Right</b> or <b>Wrong</b> for each one.</p><p>Before each job you get two offers. Read them and take one.</p>', btn: 'Show me the first offers' });
    const order = shuffle([true, false]), out = {}; let points = 0;
    for (let i = 0; i < 2; i++) {
      g.status(`Offer ${i + 1} of 2`); g.progress(i / 2);
      const o = await this.offer(g, i + 1, order[i]), pts = o.pick === 'low' ? this.LOW : this.HIGH;
      await this.job(g, i + 1, pts); points += pts;
      out[order[i] ? 'withClock' : 'plain'] = o;
    }
    return { withClock: out.withClock.pick, secondsToChooseWithClock: out.withClock.seconds, plain: out.plain.pick, clockCame: order[0] ? 'first' : 'second', points };
  },
  verdict(d) {
    const w = d.withClock === 'low';
    return { showed: w, line: w ? `When the 6-point job had a clock on it, you took it and left the 10-point job. You earned ${d.points} points out of 20.` : `You took the 10-point job even when the 6-point job had a clock on it. You earned ${d.points} points out of 20.` };
  },
  result(d) {
    return `
    <div class="block"><h3>Which job you took</h3><div>
      <div class="status-row"><b>${d.withClock === 'low' ? '6 points' : '10 points'}</b><span>When the 6-point job said "this offer closes in 60 seconds" and the 10-point job was open the whole day. You chose in ${d.secondsToChooseWithClock} seconds.</span></div>
      <div class="status-row"><b>${d.plain === 'low' ? '6 points' : '10 points'}</b><span>When neither job had a clock.</span></div></div>
      <div class="reading"><p>Sixty seconds was far more time than you needed to choose, and both jobs were the same work. The clock changed nothing about which job was better. ${d.withClock === 'low' ? 'It still pulled you to the job that paid less.' : 'You saw that, and you took the better job.'}</p>
      <p>You got these two offers one after the other, and the clock came ${d.clockCame}. In the study each person saw only one pair of offers, so nobody could compare.</p></div></div>
    <div class="block"><h3>What the published study reported</h3>
      ${pubBars([{ label: 'Chose the lower-paying job when it had a closing time', pub: 31.3, max: 100, fmt: v => v + '%' }, { label: 'Chose the lower-paying job when nothing had a closing time', pub: 13.3, max: 100, fmt: v => v + '%' }], 'Zhu, Yang and Hsee (2018), Experiment 1, as reported in a summary of the paper')}
      <div class="reading">
        <p>We could not open the paper itself, so these two figures come from a summary of it and you should treat them as approximate. In 2026 an independent group repeated the study with 2,374 people and found the effect again. It became smaller when they removed other possible reasons for the choice, but it did not go away.</p>
        <p><strong>What this means for your own day.</strong> A message with "reply by 5 pm", a sale that ends tonight, a form that closes tomorrow: each one has a clock on it, and the clock makes it feel important. The chapter you have to understand for the end-semester exam has no clock on it today. Before you pick up the job with the clock, ask "which of these two is worth more to me?"</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>One of the two offers paid less but had a closing time on it. The closing time was not real pressure: you had plenty of time to choose and to do the job. We wanted to see if a clock alone makes the worse job more attractive.</p>
    <p>Zhu, Yang and Hsee named this the <b>mere urgency effect</b>: we do what looks urgent before what is important, even when the urgent thing gives us less.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Zhu, Yang and Hsee (2018)</b> reported five experiments. People more often chose a task with a lower reward when it came with a short, and unnecessary, closing time.</li>
      <li><b>Mills, Cubitt and Starmer (2026)</b>, an independent group, repeated it with 2,374 people. They found the effect with the original method. When they added controls for other explanations, it became smaller but it was still there in every test.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, once, by an independent group with a large sample.</span></div>
      <div class="status-row"><b>Challenged</b><span>The same repeat showed that a part of the first result came from other things in the design. So the true effect is smaller than first reported.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds, in a smaller size.</span></div>
    </div></section>
  <section><h2>What we know about deadlines</h2>
    <ul>
      <li><b>A short deadline gets more replies than a long one.</b> Knowles and others (2022) asked 3,276 people to fill in a five-minute survey. With one week, 6.6% replied. With one month, 5.5% replied. The surprise was that with no deadline at all 8.3% replied, which goes against an older study. So what "no deadline" does is not settled.</li>
      <li><b>"Work grows to fill the time you give it" (Parkinson's law).</b> The experiments are from the 1960s and 1990s and are small. One repeat failed, and we found no modern test. We don't count it as shown.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Zhu, M., Yang, Y., and Hsee, C. K. (2018). The mere urgency effect. <em>Journal of Consumer Research, 45</em>, 673–690. Abstract only. The figures 31.3% and 13.3% were seen only in a summary of the paper and were not checked against it.</li>
      <li>Mills, Cubitt and Starmer (2026). An independent replication study of the mere urgency effect. <em>Journal of Consumer Research</em>, advance article. Abstract only.</li>
      <li>Knowles, S., Servátka, M., Sullivan, T., and Genç, M. (2022). Procrastination and the non-monotonic effect of deadlines on task completion. <em>Economic Inquiry, 60</em>, 706–720. Read in full as a working paper.</li>
      <li>Brannon, Hershberger and Brock (1999): abstract only. Bryan and Locke (1967): not opened.</li>
      <li>What is the lab's own: the points (6 and 10), the 60 seconds, the job, and giving both pairs of offers to the same person.</li>
    </ul></section>`
};
