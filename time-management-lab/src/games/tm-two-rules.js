/* Time Management Lab — game: One digit, two questions.
   The task-switch cost (Rogers & Monsell 1995; online replication by Crump, McDonnell & Gureckis 2013, Experiment 2). */
const GAME = {
  id: 'tm-two-rules',
  title: 'One digit, two questions',
  kind: 'A reaction game',
  time: 'About 4 minutes',
  needs: 'Two fingers',
  does: 'A digit comes up with a question above it. Sometimes the question is "odd or even?" and sometimes it is "small or big?". Answer as fast as you can without making mistakes.',
  card: 'A digit comes up with a question above it: odd or even, or small or big. Answer as fast as you can, and see what each change of question costs you.',
  steps: [
    'First you answer only "odd or even?" for a few digits. Then you answer only "small or big?".',
    'Then the two questions are mixed. Read the question above each digit before you answer.',
    'Press the left button or the right button. On a keyboard you can press <kbd>F</kbd> for left and <kbd>J</kbd> for right.'
  ],
  DIGITS: [1, 2, 3, 4, 6, 7, 8, 9],
  right(task, d) { return task === 'parity' ? (d % 2 ? 'L' : 'R') : (d < 5 ? 'L' : 'R'); },

  async block(g, tasks, label, rec, from, total) {
    g.pad({ left: 'odd<br>small', right: 'even<br>big', hint: 'Left is for odd and for small (less than 5). Right is for even and for big (more than 5).' });
    let prevTask = null, prevD = 0;
    for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];
      let d; do { d = pick(this.DIGITS); } while (d === prevD);
      g.show('&nbsp;', '<span class="muted">+</span>'); g.feedback('');
      await g.wait(500);
      g.show(task === 'parity' ? 'Odd or even?' : 'Small or big?', String(d));
      g.expect = this.right(task, d);
      const r = await g.respond();
      const ok = r.side === g.expect;
      if (rec) rec.push({ block: label, task, digit: d, sw: prevTask == null ? null : prevTask !== task, ok, t: Math.round(r.ms) });
      if (!ok) { g.feedback(task === 'parity' ? `${d} is ${d % 2 ? 'odd' : 'even'}` : `${d} is ${d < 5 ? 'small' : 'big'}`, 'bad'); await g.wait(700); }
      prevTask = task; prevD = d;
      g.progress((from + i + 1) / total);
    }
  },

  async play(g) {
    const N_PURE = 16, N_MIX = 64, total = 8 + N_PURE * 2 + N_MIX;
    const trials = [];
    await g.say({ eyebrow: 'The two questions', title: 'One digit, two questions', body: '<p>We will show you one digit at a time, from 1 to 9. The digit 5 never comes.</p><ul><li>When the question is <b>Odd or even?</b>, press <b>left for odd</b> and <b>right for even</b>.</li><li>When the question is <b>Small or big?</b>, press <b>left for small</b> (1 to 4) and <b>right for big</b> (6 to 9).</li></ul><p>Be as fast as you can, but don\'t guess.</p>', btn: 'Try eight digits for practice' });
    g.status('Practice');
    await this.block(g, shuffle(['parity', 'parity', 'parity', 'parity', 'size', 'size', 'size', 'size']), 'practice', null, 0, total);
    const order = shuffle(['parity', 'size']);
    for (let b = 0; b < 2; b++) {
      const t = order[b];
      await g.say({ eyebrow: `Round ${b + 1} of 3`, title: t === 'parity' ? 'Only "Odd or even?"' : 'Only "Small or big?"', body: `<p>In this round every digit has the same question. Press ${t === 'parity' ? 'left for odd and right for even' : 'left for small and right for big'}.</p>`, btn: 'Start the round' });
      g.status(`Round ${b + 1} of 3`);
      await this.block(g, Array(N_PURE).fill(t), 'one', trials, 8 + b * N_PURE, total);
    }
    await g.say({ eyebrow: 'Round 3 of 3', title: 'Now the two questions are mixed', body: '<p>The question can change at any digit. Read the question first, and then answer.</p><p>This is the longest round. It has 64 digits.</p>', btn: 'Start the round' });
    g.status('Round 3 of 3');
    /* a random task on every trial, as in Crump, McDonnell and Gureckis (2013) */
    let mix; do { mix = Array.from({ length: N_MIX }, () => Math.random() < 0.5 ? 'parity' : 'size'); } while (Math.abs(mix.filter((t, i) => i && t !== mix[i - 1]).length - N_MIX / 2) > 6);
    await this.block(g, mix, 'mixed', trials, 8 + 2 * N_PURE, total);
    /* summary: correct responses only, and not slower than 5 s */
    const okT = f => trials.filter(x => f(x) && x.ok && x.t < 5000).map(x => x.t);
    const errOf = f => { const a = trials.filter(f); return a.length ? a.filter(x => !x.ok).length / a.length : NaN; };
    const one = x => x.block === 'one', rep = x => x.block === 'mixed' && x.sw === false, sw = x => x.block === 'mixed' && x.sw === true;
    return {
      oneQuestion: Math.round(avg(okT(one))), repeat: Math.round(avg(okT(rep))), change: Math.round(avg(okT(sw))),
      errOne: round(errOf(one), 3), errRepeat: round(errOf(rep), 3), errChange: round(errOf(sw), 3),
      nRepeat: trials.filter(rep).length, nChange: trials.filter(sw).length, trials
    };
  },

  verdict(d) {
    const cost = d.change - d.repeat;
    return { showed: cost >= 30, line: cost >= 0 ? `Every time the question changed, you took ${cost} ms longer to answer.` : `You were ${-cost} ms faster when the question changed. That is unusual.` };
  },
  result(d) {
    const cost = d.change - d.repeat, mixCost = d.repeat - d.oneQuestion, ms = v => Math.round(v) + ' ms';
    const perHour = Math.round(Math.max(cost, 0) * 60 / 1000);
    return `
    <div class="block"><h3>How long you took to answer</h3>
      ${vsBars([
        { label: 'Only one question in the round', you: d.oneQuestion, pub: null, max: 1700, fmt: ms },
        { label: 'Mixed round, same question as before', you: d.repeat, pub: 1282, max: 1700, fmt: ms, publabel: 'Crump and others' },
        { label: 'Mixed round, the question changed', you: d.change, pub: 1507, max: 1700, fmt: ms, publabel: 'Crump and others' }
      ], { pub: 'Crump, McDonnell and Gureckis (2013), 55 people on the internet' })}
      ${cells([
        { k: 'Cost of one change', v: cost + ' ms', d: 'published: 225 ms' },
        { k: 'Cost of mixing', v: mixCost + ' ms', d: 'same question, but in the mixed round' },
        { k: 'Mistakes after a change', v: pct(d.errChange), d: 'published: 12%' },
        { k: 'Mistakes with no change', v: pct(d.errRepeat), d: 'published: 10%' }
      ])}
      <div class="reading">
        <p>You were probably faster than the people in the published study. They used four keys and you used two buttons. Look at the difference between your two mixed bars, because that difference is the result.</p>
        <p><strong>What this means for your own day.</strong> The digit was the same kind of digit every time. Only the question in your head changed, and that change alone cost you ${Math.max(cost, 0)} ms. These were two very easy questions. When you move between a Maths problem and a chat message, the two things are much bigger, and you have to load much more back into your head.</p>
        <p>${mixCost >= 20 ? `Even in the mixed round, when the question did not change, you were ${mixCost} ms slower than in the rounds with only one question. Keeping two jobs ready costs something, even when you are not changing between them.` : 'In the large internet study, people were also slower in a mixed round than in a round with one question, even when the question did not change. That second cost did not show up clearly in your data this time.'}</p>
      </div></div>`;
  },

  guide: `
  <section><h2>What the game tested</h2>
    <p>We gave you two very easy questions about the same digit. We measured how long you took when the question was the same as the last one, and how long you took when the question had just changed.</p>
    <p>The extra time after a change is called the <b>switch cost</b>. Your mind has to drop one rule and pick up the other, and that takes time even when both rules are simple.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Rogers and Monsell (1995)</b> showed a digit and a letter together and changed the question every second trial. People were slower right after each change. Giving them more time to get ready made the cost smaller, but a part of it stayed even with more than a second of warning.</li>
      <li><b>Crump, McDonnell and Gureckis (2013)</b> did it on the internet with 55 people and 96 digits, with the same two questions that you had. People took 1,282 ms when the question repeated and 1,507 ms when it changed. The cost was 225 ms. They also made a few more mistakes after a change: 12% against 10%.</li>
      <li><b>Reimers and Maylor (2005)</b> found the cost in 5,271 people aged 10 to 66 on the internet. They also found the second cost that you saw: people are slower in a mixed round than in a round with one question, even when the question does not change.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, hundreds of times since 1995, in laboratories and on the internet. It is one of the most repeated results in the study of attention.</span></div>
      <div class="status-row"><b>Challenged</b><span>Nobody has challenged that the cost exists. Lien and Ruthruff (2004) found a cost of 238 ms in the usual set-up, and found that it can go away when the two tasks are grouped as one unit. So how you organise the work matters.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds.</span></div>
    </div>
    <p>One popular claim does <b>not</b> hold up well. Ophir, Nass and Wagner (2009) reported that people who use many media at once are worse at tasks like this one. Wiradhany and Nieuwenstein (2017) repeated the study twice and put 39 results together, and the difference came out close to zero. So we don't make that claim here.</p></section>
  <section><h2>What you can do with it</h2>
    <ul>
      <li>Finish one kind of work before you start another. Do all the Maths problems, and then reply to all the messages.</li>
      <li>When you have to change, give yourself a few seconds to get ready for the new task before you start it.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Crump, M. J. C., McDonnell, J. V., and Gureckis, T. M. (2013). Evaluating Amazon's Mechanical Turk as a tool for experimental behavioral research. <em>PLoS ONE, 8</em>(3), e57410. Experiment 2. Read in full.</li>
      <li>Rogers, R. D., and Monsell, S. (1995). Costs of a predictable switch between simple cognitive tasks. <em>Journal of Experimental Psychology: General, 124</em>, 207–231. Abstract only, so no numbers from it are used here.</li>
      <li>Reimers, S., and Maylor, E. A. (2005). <em>Developmental Psychology, 41</em>. Abstract only.</li>
      <li>Lien, M.-C., and Ruthruff, E. (2004). Abstract only.</li>
      <li>Wiradhany, W., and Nieuwenstein, M. R. (2017). <em>Attention, Perception, and Psychophysics, 79</em>, 2620–2641. Read in full.</li>
      <li>What is the lab's own: two buttons in place of four keys, the two rounds with one question, and 64 mixed digits in place of 96.</li>
    </ul></section>`
};
