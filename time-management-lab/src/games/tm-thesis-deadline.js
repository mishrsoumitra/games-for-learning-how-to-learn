/* Time Management Lab — game: When will the students finish?
   The planning fallacy on real projects (Buehler, Griffin & Ross 1994). A guess-first quiz, because the effect takes days to show. */
const GAME = {
  id: 'tm-thesis-deadline',
  title: 'When will the students finish?',
  kind: 'Guess first, then see',
  time: 'About 3 minutes',
  does: 'Final-year students were asked when they would finish their thesis. You guess what happened next, one question at a time, and then you see what the researchers found.',
  card: 'Final-year students said when they would finish their thesis. Guess what happened next, and then see what the researchers found.',
  steps: [
    'You read what the researchers asked the students.',
    'You type your guess of what happened.',
    'After every guess you see the published figure.'
  ],
  ITEMS: [
    { id: 'days', short: 'Days the thesis took', q: 'The students said they would finish in 33.9 days, on average. How many days did they really take?', body: '<p>In 1994 three researchers in Canada asked 37 final-year psychology students one question: "When do you think you will submit your thesis?" Then they waited and noted the real date.</p>', unit: 'days', min: 1, max: 400, real: 55.5, close: 0.15,
      say: '<p>The students took 55.5 days on average. That is 21.6 days more than they had said. They knew the work well, and it was their own thesis.</p>' },
    { id: 'ontime', short: 'Students who finished by their own date', q: 'Out of every 100 students, how many finished by the date they had given?', body: '<p>Each student chose the date. Nobody forced a date on them.</p>', unit: 'out of 100', min: 0, max: 100, real: 29.7, close: 0.25, fmt: v => v + '%',
      say: '<p>Only 29.7% finished by their own date. About 7 in every 10 students were late by their own plan.</p>' },
    { id: 'worst', short: 'Finished by their "worst case" date', q: 'The students also gave a date for "if everything goes as badly as it possibly can". How many out of 100 finished by that date?', body: '<p>The average "worst case" guess was 48.6 days.</p>', unit: 'out of 100', min: 0, max: 100, real: 48.7, close: 0.25, fmt: v => v + '%',
      say: '<p>Only 48.7% finished by their worst-case date. For half of the students, the real time was worse than the worst they could imagine.</p>' },
    { id: 'past', short: 'Thoughts about past work while planning', q: 'Other students spoke their thoughts aloud while they made a prediction. Out of every 100 thoughts, how many were about how long similar work had taken them in the past?', body: '<p>The rest of the thoughts were mostly about the plan for this work: what they would do first, what next, and so on.</p>', unit: 'out of 100', min: 0, max: 100, real: 7, close: 0.3, slack: 3, fmt: v => v + '%',
      say: '<p>Only 7% of the thoughts were about the past. About three quarters were about the plan for the future. We look at the plan and we forget our own record.</p>' },
    { id: 'fix', q: 'Three groups had a computer assignment with a deadline. Which group predicted its finishing time most correctly?', body: '<p>All the students usually finished such assignments about a day before the deadline.</p>',
      options: ['The group that only made a prediction', 'The group that first remembered when they had finished similar assignments in the past', 'The group that remembered the past, and then wrote how the past applies to this assignment'], right: 2,
      say: '<p>The first group predicted 5.5 days and took 6.8. The second group predicted 5.3 days and took 6.3. The third group predicted 7.0 days and took 7.0.</p><p>Only remembering the past did not help. The students had to connect it to the assignment in front of them: "Last time I finished one day before the deadline, so this time I will too."</p>' }
  ],
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Guess what the students did', body: '<p>You can\'t feel this result in three minutes, because it takes weeks to happen. So we will tell you what the researchers asked, and you will guess what they found.</p>', btn: 'Show me the first question' });
    return quizPlay(g, this.ITEMS);
  },
  verdict(d) { return quizVerdict(this.ITEMS, d); },
  result(d) {
    return quizResult(this.ITEMS, d) + `<div class="block"><h3>Try it on yourself this week</h3><div class="reading">
      <p>Pick one assignment that is due this week. Write down today the day and the time at which you will submit it. When you submit it, write the real day and time next to it.</p>
      <p>Do this for five assignments. Then you will have your own record, and that record is the best thing you can use for your next prediction.</p>
      <p><strong>One caution.</strong> This result is about real work that takes days and has a deadline. For a small job of one or two minutes, people often guess too much time. So don't expect to see it in a short game.</p></div></div>`;
  },
  guide: `
  <section><h2>What the game was about</h2>
    <p>We are too hopeful about when we will finish our own work. We believe our plan, and we don't look at how long similar work took us before. Kahneman and Tversky named this the <b>planning fallacy</b> in 1979.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Buehler, Griffin and Ross (1994)</b>, Study 1: 37 thesis students predicted 33.9 days and took 55.5 days. 29.7% finished by their own date. Their best-case guess was 27.4 days (10.8% made it) and their worst-case guess was 48.6 days (48.7% made it).</li>
      <li>Study 2: for academic work due in the coming week, students predicted 5.8 days and took 10.7. Only 37% finished when they said they would, although they were about 74% sure.</li>
      <li>Study 3: of the thoughts spoken aloud while predicting, 74% were about the future plan and 7% were about past experience.</li>
      <li>Study 4: students who recalled their past finishing times and wrote how these apply to the new assignment predicted 7.0 days and took 7.0 days. 60% of them finished on time, against 29% of the students who only predicted.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, for real projects with a deadline. Wiese, Buehler and Griffin (2016) found it again with 187 adults on the internet. A review by Halkjelsvik and Jørgensen (2012) found guesses that were too short in most engineering and management studies.</span></div>
      <div class="status-row"><b>Challenged</b><span>The same review found that, in psychology laboratories, too-short guesses were <b>not</b> more common than too-long ones. Roy and Christenfeld (2007) found that the effect goes away when the task is new to the person. In a paid study by Lorko and others (2019), people guessed 17% too little in the first round and were accurate by the second round.</span></div>
      <div class="status-row"><b>The remedy</b><span>The result that using your past record helps comes from one study in 1994. We found no other group that repeated that exact method. Lorko and others (2019) found that a simple rule, "it will take what it took last time", beat people's own guesses in 65% to 77% of cases.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds in part: for "when will I be done?" on real work that takes days. It does not hold for "how many minutes of work is this?" on a short job in a laboratory.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Buehler, R., Griffin, D., and Ross, M. (1994). Exploring the "planning fallacy": why people underestimate their task completion times. <em>Journal of Personality and Social Psychology, 67</em>, 366–381. Read in full.</li>
      <li>Wiese, J., Buehler, R., and Griffin, D. (2016). Backward planning. <em>Judgment and Decision Making, 11</em>, 147–167. Read in full; its tables did not load.</li>
      <li>Halkjelsvik, T., and Jørgensen, M. (2012). From origami to software development. <em>Psychological Bulletin, 138</em>, 238–271. Abstract only.</li>
      <li>Roy, M. M., and Christenfeld, N. J. S. (2007). <em>Memory and Cognition</em>. Abstract only.</li>
      <li>Lorko, M., Servátka, M., and Zhang, L. (2019). <em>Journal of Economic Behavior and Organization</em>. Read in full, in the working-paper copy.</li>
      <li>Kahneman and Tversky (1979) was not opened.</li>
    </ul></section>`
};
