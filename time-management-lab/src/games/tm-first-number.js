/* Time Management Lab — game: Two jobs, two guesses.
   Anchoring of time estimates (Lorko, Servátka & Zhang 2019; König 2005; Thomas & Handley 2008). */
const GAME = {
  id: 'tm-first-number',
  title: 'Two jobs, two guesses',
  kind: 'Guess, then do',
  time: 'About 4 minutes',
  needs: 'Two fingers',
  does: 'We show you two small jobs. For each one you say how many seconds it will take you. Then you do both jobs, and we compare your guesses with the clock.',
  card: 'Say how many seconds two small jobs will take you. Then do both jobs, and compare your guesses with the clock.',
  steps: [
    'You see one example of each job, and a question about how long the whole job will take you.',
    'You type your guess in seconds for each job.',
    'Then you do both jobs. Each job has 30 small questions. Press left or right for each one.'
  ],
  LOW: 5, HIGH: 240, N: 30,
  JOBS: {
    bigger: { name: 'True or false', eg: '47 &gt; 52', what: 'You see two numbers with a sign between them, such as <b>47 &gt; 52</b>. You press <b>True</b> or <b>False</b>.', left: 'True', right: 'False' },
    sums: { name: 'Right or wrong', eg: '7 + 8 = 16', what: 'You see a small addition with an answer, such as <b>7 + 8 = 16</b>. You press <b>Right</b> or <b>Wrong</b>.', left: 'Right', right: 'Wrong' }
  },
  make(job) {
    if (job === 'bigger') { let a, b; do { a = 11 + rnd(88); b = 11 + rnd(88); } while (a === b || Math.abs(a - b) > 30); const gt = Math.random() < 0.5; return { text: `${a} ${gt ? '&gt;' : '&lt;'} ${b}`, ans: (gt ? a > b : a < b) ? 'L' : 'R' }; }
    const a = 3 + rnd(7), b = 3 + rnd(7), ok = Math.random() < 0.5, shown = ok ? a + b : a + b + pick([-2, -1, 1, 2]);
    return { text: `${a} + ${b} = ${shown}`, ans: ok ? 'L' : 'R' };
  },
  async ask(g, job, anchor, n) {
    const J = this.JOBS[job], label = anchor < 60 ? anchor + ' seconds' : anchor / 60 + ' minutes';
    const c = await g.choose({ eyebrow: `Job ${n} of 2 · ${J.name}`, title: `Will this job take you less than ${label}, or more than ${label}?`, body: `<p>${J.what}</p><p>The job has <b>${this.N} of these</b>, one after the other. A mistake has to be answered again.</p>`, options: [{ label: 'Less than ' + label, value: 'less' }, { label: 'More than ' + label, value: 'more' }], row: true });
    const est = await g.number({ eyebrow: `Job ${n} of 2 · ${J.name}`, title: 'How many seconds will the whole job take you?', body: `<p>Type your best guess for all ${this.N} questions together.</p>`, unit: 'seconds', min: 1, max: 3600 });
    return { side: c.value, est };
  },
  async run(g, job, n) {
    const J = this.JOBS[job];
    await g.say({ eyebrow: `Job ${n} of 2`, title: J.name, body: `<p>${J.what}</p><p>Go as fast as you can without guessing. The clock starts when the first question comes up.</p>`, btn: 'Start the job' });
    await g.countdown(J.name);
    g.pad({ left: J.left, right: J.right });
    const t0 = now(); let done = 0, wrong = 0;
    while (done < this.N) {
      const it = this.make(job);
      g.show(`${done + 1} of ${this.N}`, `<span style="font-size:.6em">${it.text}</span>`); g.expect = it.ans;
      const r = await g.respond();
      if (r.side === it.ans) { done++; g.feedback(''); } else { wrong++; g.feedback('That was a mistake. Here is another one.', 'bad'); }
      g.progress((n - 1) / 2 + done / this.N / 2);
    }
    return { secs: round((now() - t0) / 1000, 1), wrong };
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'First you guess, and then you do', body: '<p>We have two small jobs for you. Before you do them, we will ask you how long each one will take.</p><p>Give the guess you believe. Nobody else sees it.</p>', btn: 'Show me the first job' });
    const jobs = shuffle(['bigger', 'sums']), anchors = shuffle([this.LOW, this.HIGH]);
    g.status('Your guesses');
    const q = [];
    for (let i = 0; i < 2; i++) q.push(await this.ask(g, jobs[i], anchors[i], i + 1));
    g.status('The jobs');
    const done = [];
    for (let i = 0; i < 2; i++) done.push(await this.run(g, jobs[i], i + 1));
    const row = i => ({ job: jobs[i], asked: anchors[i], said: q[i].side, guess: q[i].est, real: done[i].secs, mistakes: done[i].wrong });
    const lo = anchors[0] === this.LOW ? 0 : 1;
    return { low: row(lo), high: row(1 - lo), firstAsked: anchors[0] === this.LOW ? 'low' : 'high' };
  },
  verdict(d) {
    const rl = d.low.guess / d.low.real, rh = d.high.guess / d.high.real;
    return { showed: rh > rl * 1.15, line: `After the question about ${this.LOW} seconds you guessed ${d.low.guess} s. After the question about ${this.HIGH / 60} minutes you guessed ${d.high.guess} s. Each job really took you about ${Math.round((d.low.real + d.high.real) / 2)} s.` };
  },
  result(d) {
    const s = v => round(v, 0) + ' s', J = this.JOBS, mx = Math.max(d.low.guess, d.high.guess, d.low.real, d.high.real) * 1.05;
    const rl = d.low.guess / d.low.real, rh = d.high.guess / d.high.real;
    return `
    <div class="block"><h3>Your guess and the clock</h3>
      ${vsBars([
        { label: `${J[d.low.job].name}: we asked "less or more than ${this.LOW} seconds?"`, you: d.low.guess, pub: d.low.real, publabel: 'the clock', max: mx, fmt: s },
        { label: `${J[d.high.job].name}: we asked "less or more than ${this.HIGH / 60} minutes?"`, you: d.high.guess, pub: d.high.real, publabel: 'the clock', max: mx, fmt: s }
      ], { you: 'Your guess', pub: 'The time you really took' })}</div>
    <div class="block"><h3>Your guess as a share of the real time, next to the published study</h3>
      ${vsBars([
        { label: 'After a question with a small number', you: rl, pub: 393 / 751, max: 2, fmt: pct, publabel: 'Lorko and others' },
        { label: 'After a question with a big number', you: rh, pub: 868 / 791, max: 2, fmt: pct, publabel: 'Lorko and others' }
      ], { pub: 'Lorko, Servátka and Zhang (2019): 3 minutes or 20 minutes was asked about a job of about 12 minutes' })}
      <div class="reading">
        <p>100% means the guess was equal to the real time. The two jobs take about the same time, and you had not done either of them when you guessed. The only thing that was different was the number inside our first question: ${this.LOW} seconds for one job and ${this.HIGH / 60} minutes for the other.</p>
        <p>${rh > rl * 1.15 ? 'Your guess was higher after the big number. You knew the number came from us and meant nothing, and it still moved your guess.' : 'Your two guesses were not pulled apart by our numbers this time. In the study, most people were pulled: 84% of the people who heard the small number guessed too little.'}</p>
        <p><strong>What this means for your own day.</strong> When a friend says "this assignment takes an hour", that number stays in your head and your own plan moves towards it. Before you ask anyone, write down your own guess. Even better, look at how long the last assignment of this kind took you.</p>
        <p>You did both parts of this game yourself, so the first number may also have pulled your second guess. In the study, different people heard the small number and the big number.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>Before each guess we asked you a question with a number in it: "less or more than 5 seconds?" for one job and "less or more than 4 minutes?" for the other. Both numbers were far from the truth. We wanted to see if your guess moved towards the number you had just read.</p>
    <p>This pull is called <b>anchoring</b>. The first number you hear works like an anchor, and your own estimate does not move far from it.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Lorko, Servátka and Zhang (2019)</b> paid 93 people for accurate guesses. The job was to judge inequalities like the ones you saw, until 400 were right. It took about 12 and a half minutes. One group was first asked "less or more than 3 minutes?", one group "less or more than 20 minutes?", and one group was asked nothing.</li>
      <li>The group with the small number guessed 393 seconds on average. The group with no number guessed 577 seconds. The group with the big number guessed 868 seconds. The real times were 751, 741 and 791 seconds.</li>
      <li>84% of the people who heard the small number guessed too little. The pull was still there in the third round, after people had done the job twice.</li>
      <li><b>König (2005)</b> and <b>Thomas and Handley (2008)</b> found the same pull with other jobs. Thomas, Handley and Newstead (2007) found that the time your last job took also works as an anchor for your next guess.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, by several groups of researchers, with different jobs. We found no study that failed to find it.</span></div>
      <div class="status-row"><b>Challenged</b><span>Not for time estimates. What is argued about is why it happens.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds.</span></div>
    </div></section>
  <section><h2>What about the planning fallacy?</h2>
    <p>You may have heard that people always guess too little time. That is true for real projects that take days, and you can try that in the game "When will the students finish?". For small jobs of a minute or two it is not true. People often guess too much for very short jobs. So if your guesses here were too high, that fits the studies too.</p></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Lorko, M., Servátka, M., and Zhang, L. (2019). Anchoring in project duration estimation. <em>Journal of Economic Behavior and Organization</em>. Read in full, in the working-paper copy.</li>
      <li>König, C. J. (2005). <em>Psychological Reports, 96</em>, 253–256. Abstract only.</li>
      <li>Thomas, K. E., and Handley, S. J. (2008). <em>Acta Psychologica, 127</em>, 24–29. Abstract only.</li>
      <li>Thomas, K. E., Handley, S. J., and Newstead, S. E. (2007). <em>Quarterly Journal of Experimental Psychology</em>. Abstract only.</li>
      <li>What is the lab's own: jobs of 30 questions in place of 400, the two numbers (5 seconds and 4 minutes), and giving both numbers to the same person.</li>
    </ul></section>`
};
