/* Time Management Lab — game: Beat the bar.
   The speed–accuracy trade-off (Wickelgren 1977; Heitz 2014 review). The time limits are set from the player's own speed. */
const GAME = {
  id: 'tm-beat-the-bar',
  title: 'Beat the bar',
  kind: 'A reaction game',
  time: 'About 3 minutes',
  needs: 'Two fingers',
  does: 'You check small additions: right or wrong? In the first round you take your time. In the next two rounds a bar runs out, and you have to answer before it does.',
  card: 'Check small additions: right or wrong? First you take your time. Then a bar runs out, and you have to answer before it does.',
  steps: [
    'You see an addition with an answer, such as 7 + 8 = 16. You press Right or Wrong.',
    'In round 1 there is no hurry. Get every one correct.',
    'In rounds 2 and 3 you have to answer before the bar is empty. An answer that comes too late is counted as a mistake.'
  ],
  N: 24,
  make() { const a = 3 + rnd(7), b = 3 + rnd(7), ok = Math.random() < 0.5, shown = ok ? a + b : a + b + pick([-2, -1, 1, 2]); return { text: `${a} + ${b} = ${shown}`, ans: ok ? 'L' : 'R' }; },
  async round(g, n, limit) {
    g.pad({ left: 'Right', right: 'Wrong', bar: !!limit });
    const tr = [];
    for (let i = 0; i < this.N; i++) {
      g.show(`Round ${n} · ${i + 1} of ${this.N}`, '<span class="muted" style="font-size:.6em">+</span>'); await g.wait(450);
      const it = this.make(); g.show(null, `<span style="font-size:.6em">${it.text}</span>`); g.expect = it.ans;
      const r = await g.respond(limit || 0);
      const ok = r.side === it.ans;
      tr.push({ ok, late: r.side == null, t: Math.round(r.ms) });
      g.feedback(r.side == null ? 'Too late' : ok ? '' : 'Mistake', 'bad');
      if (!ok) await g.wait(350);
      g.progress(((n - 1) * this.N + i + 1) / (3 * this.N));
    }
    const ans = tr.filter(x => !x.late);
    return { limit: limit || null, right: tr.filter(x => x.ok).length / tr.length, late: tr.filter(x => x.late).length, ms: Math.round(avg(ans.map(x => x.t))), median: Math.round(med(ans.map(x => x.t))) };
  },
  async play(g) {
    await g.say({ eyebrow: 'Round 1 of 3', title: 'Take your time and get every one correct', body: '<p>You will see an addition with an answer. Press <b>Right</b> when the answer is correct and <b>Wrong</b> when it is not.</p><p>There is no time limit in this round. Aim for no mistakes.</p>', btn: 'Start round 1' });
    g.status('Round 1 of 3');
    const r1 = await this.round(g, 1, 0);
    const l2 = Math.round(clamp(r1.median * 0.72, 450, 2500)), l3 = Math.round(clamp(r1.median * 0.5, 320, 1800));
    await g.say({ eyebrow: 'Round 2 of 3', title: 'Now answer before the bar is empty', body: `<p>A bar under the addition runs out in <b>${round(l2 / 1000, 2)} seconds</b>. We set this from your own speed in round 1.</p><p>Answer before it is empty. An answer that comes too late is counted as a mistake.</p>`, btn: 'Start round 2' });
    g.status('Round 2 of 3');
    const r2 = await this.round(g, 2, l2);
    await g.say({ eyebrow: 'Round 3 of 3', title: 'The bar is even faster now', body: `<p>This time the bar runs out in <b>${round(l3 / 1000, 2)} seconds</b>. Do what you can.</p>`, btn: 'Start round 3' });
    g.status('Round 3 of 3');
    const r3 = await this.round(g, 3, l3);
    return { noHurry: r1, bar: r2, fastBar: r3 };
  },
  verdict(d) {
    const drop = d.noHurry.right - d.fastBar.right;
    return { showed: drop >= 0.08, line: `With no hurry you got ${pct(d.noHurry.right)} right. With the fastest bar you got ${pct(d.fastBar.right)} right.` };
  },
  result(d) {
    const R = [['No hurry', d.noHurry], ['The bar', d.bar], ['The faster bar', d.fastBar]];
    /* right answers per minute of answering time (the waiting between questions is left out) */
    const perMin = r => { if (!r.ms) return 0; const t = (r.limit ? (this.N - r.late) * r.ms + r.late * r.limit : this.N * r.ms) / 60000; return r.right * this.N / t; };
    const best = R.slice().sort((a, b) => perMin(b[1]) - perMin(a[1]))[0][0];
    return `
    <div class="block"><h3>How many you got right in each round</h3>
      ${vsBars(R.map(([l, r]) => ({ label: l + (r.limit ? ` (${round(r.limit / 1000, 2)} s allowed)` : ''), you: r.right, pub: null, max: 1, fmt: pct })), { pub: false })}
      ${cells(R.map(([l, r]) => ({ k: l, v: r.ms ? r.ms + ' ms' : 'none in time', d: `average time for an answer${r.late ? ', and ' + r.late + ' came too late' : ''}` })))}
      ${cells(R.map(([l, r]) => ({ k: l, v: round(perMin(r), 0) + ' a minute', d: 'right answers for each minute of answering' })))}
      <div class="reading">
        <p>${d.noHurry.right - d.fastBar.right >= 0.08 ? 'As the bar got faster, you answered faster and you made more mistakes. You did not become worse at addition in two minutes. You gave each addition less time, and with less time your mind checks less.' : 'Your mistakes did not go up much with the faster bar this time. For most people they do, and with an even faster bar they would for you too.'}</p>
        <p>You got the most right answers for each minute in the round "${best}". Going faster gives you more answers in a minute only up to a point. After that point the mistakes take away more than the speed gives.</p>
        <p><strong>What this means for your own day.</strong> When you rush through a problem set in the last hour before the deadline, you are in round 3. Each problem gets less time, and you make mistakes that you would not make on a normal day. A wrong answer that you have to find and fix later costs more time than doing it at your normal speed.</p>
        <p>There is no grey bar here. We did not find a study that used this exact task, so we don't show a published figure next to yours.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>We gave you the same easy job three times and took away more and more of the time. We wanted to see what happens to your accuracy when you are made to go faster.</p>
    <p>Researchers call this the <b>speed-accuracy trade-off</b>. You can buy speed with mistakes, or accuracy with time. You can't have the most of both.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Heitz (2014)</b> reviewed the research and described the trade-off as present in almost every task and every species that has been tested, from insects to monkeys to people.</li>
      <li>The shape is always the same. With very little time, answers are close to guessing. As more time is allowed, accuracy rises quickly and then levels off.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. It has been found for more than a hundred years, in every kind of decision task.</span></div>
      <div class="status-row"><b>Challenged</b><span>Not the trade-off itself. A related claim is weaker: that time pressure kills creative thinking. That comes from one diary study in seven companies (Amabile and others, 2002), published in a magazine, and we found no repeat of it. So it is not in this game.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds. It is the most solid result in this lab, although we have no single paper with numbers to put next to yours.</span></div>
    </div></section>
  <section><h2>Does a deadline help or hurt, then?</h2>
    <p>A deadline makes you start, and that helps. A deadline that is too close makes you rush, and that costs accuracy. A plan for your week should leave enough time so that the work is not done in round 3.</p></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Heitz, R. P. (2014). The speed-accuracy tradeoff: history, physiology, methodology, and behavior. <em>Frontiers in Neuroscience, 8</em>, 150. Abstract only.</li>
      <li>Wickelgren, W. A. (1977). Speed-accuracy tradeoff and information processing dynamics. <em>Acta Psychologica, 41</em>, 67–85. Not opened.</li>
      <li>Amabile, T. M., Hadley, C. N., and Kramer, S. J. (2002). Creativity under the gun. <em>Harvard Business Review</em>. Seen only in a summary.</li>
      <li>The task, the three rounds and the time limits (72% and 50% of your own usual time) are the lab's own.</li>
    </ul></section>`
};
