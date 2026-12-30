/* Reading and Notes Lab — game: Two new procedures.
   Studying worked examples against solving problems, for a procedure that is new to you
   (Barbieri et al. 2023; Tetzlaff et al. 2025). Both procedures are invented for this lab. */
const GAME = {
  id: 'rn-worked-example',
  title: 'Two new procedures',
  kind: 'Learn two rules, then use them',
  time: 'About 7 minutes',
  needs: 'A pen and paper help',
  does: 'You learn two small procedures with numbers that we made up for this game. You practise each one in a different way. Then you use each one on three new numbers.',
  card: 'Learn two made-up procedures with numbers. You practise each in a different way, and then you use each one on three new numbers.',
  steps: [
    'For each procedure you first see its four steps for 25 seconds.',
    'Then you practise it. The card tells you how.',
    'After both procedures, you use each one on three new numbers. The steps are not shown again. We count your right answers and your time.'
  ],
  RULE: 25, EX: 35,
  PR: {
    tag: {
      name: 'the tag', of: n => `the tag of ${n}`,
      rule: ['Take a number with three digits.', 'Multiply the first digit by 3.', 'Add the middle digit, and then take away the last digit.', 'Keep only the last digit of what you have. That digit is the tag.'],
      solve(n) { const a = Math.floor(n / 100), b = Math.floor(n / 10) % 10, c = n % 10; return (3 * a + b - c) % 10; },
      work(n) { const a = Math.floor(n / 100), b = Math.floor(n / 10) % 10, c = n % 10, m = 3 * a, s = m + b - c; return [`The first digit is ${a}. Multiply by 3: ${a} × 3 = ${m}.`, `Add the middle digit and take away the last: ${m} + ${b} − ${c} = ${s}.`, `Keep only the last digit of ${s}. The tag of ${n} is <b>${s % 10}</b>.`]; },
      practice: [263, 548], test: [371, 684, 925]
    },
    fold: {
      name: 'the fold', of: n => `the fold of ${n}`,
      rule: ['Take a number with four digits. Add its first digit and its last digit.', 'Multiply the two middle digits.', 'Take the smaller of these two results away from the bigger one.', 'Count the odd digits in the number you started with, and add that count. This is the fold.'],
      parts(n) { const d = String(n).split('').map(Number), s = d[0] + d[3], m = d[1] * d[2], diff = Math.abs(s - m), odd = d.filter(x => x % 2).length; return { d, s, m, diff, odd }; },
      solve(n) { const p = this.parts(n); return p.diff + p.odd; },
      work(n) { const p = this.parts(n), odds = p.d.filter(x => x % 2); return [`Add the first and the last digit: ${p.d[0]} + ${p.d[3]} = ${p.s}.`, `Multiply the two middle digits: ${p.d[1]} × ${p.d[2]} = ${p.m}.`, `Take the smaller from the bigger: ${Math.max(p.s, p.m)} − ${Math.min(p.s, p.m)} = ${p.diff}.`, `The odd digits in ${n} are ${odds.length ? odds.join(', ') : 'none'}, so the count is ${p.odd}. ${p.diff} + ${p.odd} = <b>${p.diff + p.odd}</b>. That is the fold of ${n}.`]; },
      practice: [3524, 6183], test: [2745, 8326, 5937]
    }
  },
  ruleHtml(p) { return `<h4>How to find ${p.name} of a number</h4><ol style="margin:0;padding-left:22px">${p.rule.map(r => `<li>${r}</li>`).join('')}</ol>`; },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two procedures that nobody has seen before', body: '<p>We made up two procedures with numbers. One is called <b>the tag</b> of a number and the other is called <b>the fold</b>. They mean nothing. We made them up so that every student starts as a beginner.</p><p>You may use a pen and paper for the sums.</p>', btn: 'Go on' });
    const order = shuffle(['tag', 'fold']), exampleOn = pick(order), train = {};
    for (let i = 0; i < 2; i++) {
      const k = order[i], p = this.PR[k], mode = k === exampleOn ? 'examples' : 'problems'; g.status(`Procedure ${i + 1} of 2`); g.progress(i * 0.25);
      await g.say({ eyebrow: `Procedure ${i + 1} of 2`, title: `How to find ${p.name} of a number`, body: `<p>The four steps stay on the screen for ${this.RULE} seconds. Read them carefully. You will not see them again.</p>`, btn: 'Show me the steps' });
      await g.read({ eyebrow: `Procedure ${i + 1} of 2`, text: this.ruleHtml(p), secs: this.RULE });
      if (mode === 'examples') {
        await g.say({ eyebrow: `Practice · ${p.name}`, title: 'Study two worked examples', body: `<p>You will see two numbers with every step worked out. Follow each step and check that you see why it is so. Each example stays for up to ${this.EX} seconds.</p>`, btn: 'Show me the first example' });
        for (let j = 0; j < 2; j++) {
          const n = p.practice[j];
          await g.read({ eyebrow: `Worked example ${j + 1} of 2`, text: `<h4>Find ${p.of(n)}</h4><ol style="margin:0;padding-left:22px">${p.work(n).map(s => `<li>${s}</li>`).join('')}</ol>`, secs: this.EX, early: true, min: 6, btn: 'I have followed every step' });
        }
        train[k] = { mode, practiceRight: null };
      } else {
        await g.say({ eyebrow: `Practice · ${p.name}`, title: 'Solve two problems', body: '<p>You will get two numbers. Work each one out from the steps you have just read. After each answer we tell you if it is right, and we tell you the correct answer.</p>', btn: 'Show me the first problem' });
        let ok = 0;
        for (let j = 0; j < 2; j++) {
          const n = p.practice[j], right = p.solve(n); g.expectNumber = right;
          const v = await g.number({ eyebrow: `Practice problem ${j + 1} of 2`, title: `Find ${p.of(n)}`, min: -99, max: 999 });
          if (v === right) ok++;
          await g.say({ eyebrow: v === right ? 'Right' : 'Wrong', title: v === right ? `Yes, ${p.of(n)} is ${right}.` : `The answer is ${right}.`, body: v === right ? '' : `<p>You answered ${v}.</p>`, btn: j === 0 ? 'Next problem' : 'Go on' });
        }
        g.expectNumber = null;
        train[k] = { mode, practiceRight: ok };
      }
    }
    await g.say({ eyebrow: 'The test', title: 'Three new numbers for each procedure', body: '<p>The steps are not shown again. Work carefully. We count your right answers, and we time you.</p>', btn: 'Start the test' });
    const res = {};
    for (let i = 0; i < 2; i++) {
      const k = order[i], p = this.PR[k]; let ok = 0; const t0 = now(); g.status(`Test · ${p.name}`);
      for (let j = 0; j < 3; j++) {
        const n = p.test[j]; g.progress(0.5 + (i * 3 + j) / 12); g.expectNumber = p.solve(n);
        const v = await g.number({ eyebrow: `Test · ${p.name} · ${j + 1} of 3`, title: `Find ${p.of(n)}`, min: -99, max: 999 });
        if (v === p.solve(n)) ok++;
      }
      g.expectNumber = null;
      res[k] = { right: ok, seconds: Math.round((now() - t0) / 1000) };
    }
    const other = exampleOn === 'tag' ? 'fold' : 'tag';
    return { examplesOn: this.PR[exampleOn].name, problemsOn: this.PR[other].name, examplesRight: res[exampleOn].right, problemsRight: res[other].right, examplesSeconds: res[exampleOn].seconds, problemsSeconds: res[other].seconds, practiceRight: train[other].practiceRight, examplesCame: order[0] === exampleOn ? 'first' : 'second' };
  },
  verdict(d) {
    const showed = d.examplesRight > d.problemsRight || (d.examplesRight === d.problemsRight && d.examplesSeconds < d.problemsSeconds * 0.9);
    return { showed, line: `You got ${d.examplesRight} of 3 right on ${d.examplesOn}, which you learned from worked examples, and ${d.problemsRight} of 3 on ${d.problemsOn}, which you learned by solving problems.` };
  },
  result(d) {
    const f = v => v + ' of 3', s = v => v + ' s', mx = Math.max(d.examplesSeconds, d.problemsSeconds, 1) * 1.1;
    return `
    <div class="block"><h3>Right answers in the test</h3>
      ${vsBars([
        { label: `${d.examplesOn}: you studied two worked examples`, you: d.examplesRight, max: 3, fmt: f },
        { label: `${d.problemsOn}: you solved two problems`, you: d.problemsRight, max: 3, fmt: f }
      ], { pub: false })}
    </div>
    <div class="block"><h3>Time for the three test numbers</h3>
      ${vsBars([
        { label: `${d.examplesOn}, after worked examples`, you: d.examplesSeconds, max: mx, fmt: s },
        { label: `${d.problemsOn}, after solving`, you: d.problemsSeconds, max: mx, fmt: s }
      ], { pub: false })}
      <div class="reading">
        <p>You practised ${d.examplesOn} ${d.examplesCame}. In the practice problems for ${d.problemsOn} you got ${d.practiceRight} of 2 right.</p>
        <p>When a procedure is new, solving a problem takes all your attention: you search for the next step, and little is left for learning why the step is there. A worked example shows you the steps, so you can spend your attention on understanding them.</p>
        <p>Across 55 studies in mathematics, students who studied worked examples did better than students who solved the same problems, by about half of the usual spread between students (g = 0.48). We show no grey bars, because that study gives the size of the effect and no scores. The two procedures are also not equally hard, so one person's result can go either way.</p>
        <p><strong>What this means for your reading.</strong> In a new chapter, don't jump to the exercises. First go through the solved examples in the textbook, line by line, and ask at each line why it follows. Then close the book and solve the same example on your own. Then do the exercises.</p>
        <p>This changes when you know the method. A summary of 60 studies found that step-by-step help raised the scores of beginners (d = 0.505) and lowered the scores of students who already knew the material (d = −0.428). So when a kind of problem has become easy for you, stop reading solved examples of it and solve problems.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You learned two procedures that were new to you. For one, you studied two examples with every step worked out. For the other, you solved two problems and were told only the right answer. Then you were tested on both. We wanted to see which kind of practice teaches a beginner more.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Barbieri, Miller-Cotto, Clerjuste and Chawla (2023)</b> combined 55 studies in mathematics, from primary school to university. Studying worked examples gave better results than solving the problems without help: g = 0.48, a medium gain. Correct examples alone worked better than examples with mistakes in them.</li>
      <li><b>Tetzlaff, Simonsmeier, Peters and Brod (2025)</b> combined 60 experiments with 5,924 learners. Each experiment compared more help with less help, for learners who knew little and learners who knew a lot. Learners who knew little did better with more help (d = 0.505). Learners who knew a lot did worse with more help (d = −0.428). Researchers call this the expertise reversal effect.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. The gain from worked examples has been found in many studies by many groups since the 1980s. The combined study we read covers mathematics only.</span></div>
      <div class="status-row"><b>Challenged</b><span>Not the main result. Two cautions come from the 2025 study itself. The results differ a lot from one study to the next. And the harm to learners who know a lot is the weaker half: it was large when "knowing a lot" meant being in a higher class, and small when it was measured inside one class. The authors' own advice is to give help when in doubt.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up: worked examples help beginners. The help should stop once you know the method.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Barbieri, C. A., Miller-Cotto, D., Clerjuste, S. N., and Chawla, K. (2023). A meta-analysis of the worked examples effect on mathematics performance. <em>Educational Psychology Review, 35</em>, article 11. Abstract only.</li>
      <li>Tetzlaff, L., Simonsmeier, B., Peters, T., and Brod, G. (2025). A cornerstone of adaptivity: A meta-analysis of the expertise reversal effect. <em>Learning and Instruction, 98</em>, 102142. Read in full.</li>
      <li>Sweller and Cooper (1985) and Atkinson, Derry, Renkl and Wortham (2000). The first was not opened; the second was seen as an abstract with no numbers.</li>
      <li>The two procedures, the numbers and the timings are the lab's own. The studies compare two groups of students on one topic. The game compares two made-up procedures inside one person, so it is our own version and not a repeat of a study.</li>
    </ul></section>`
};
