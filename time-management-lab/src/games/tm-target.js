/* Time Management Lab — game: Forty-five seconds, three times.
   Goal setting: a specific, hard goal against "do your best" (Locke & Latham 2002; Epton, Currie & Armitage 2017). */
const GAME = {
  id: 'tm-target',
  title: 'Forty-five seconds, three times',
  kind: 'A counting game',
  time: 'About 4 minutes',
  needs: 'Two fingers',
  does: 'You check as many small additions as you can in 45 seconds. You do this three times. Before each round we tell you what to aim for.',
  card: 'Check as many small additions as you can in 45 seconds. You do this three times, and before each round we tell you what to aim for.',
  steps: [
    'You see an addition with an answer, such as 6 + 9 = 15. You press Right or Wrong.',
    'Each round lasts 45 seconds. Every correct answer adds one to your score, and every mistake takes one away.',
    'Read the card before each round carefully. It tells you what to aim for.'
  ],
  SECS: 45,
  make() { const a = 3 + rnd(7), b = 3 + rnd(7), ok = Math.random() < 0.5, shown = ok ? a + b : a + b + pick([-2, -1, 1, 2]); return { text: `${a} + ${b} = ${shown}`, ans: ok ? 'L' : 'R' }; },
  async round(g, n, target) {
    await g.countdown(`Round ${n} of 3`);
    g.pad({ left: 'Right', right: 'Wrong', bar: true });
    const total = this.SECS * 1000, t0 = now(); let right = 0, wrong = 0;
    const bar = $('#rtBarI'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${total}ms linear`; bar.style.width = '0%';
    const head = () => target ? `Score ${right - wrong} · your target is ${target}` : `Score ${right - wrong}`;
    while (now() - t0 < total) {
      const it = this.make(); g.show(head(), `<span style="font-size:.6em">${it.text}</span>`); g.expect = it.ans;
      const left = total - (now() - t0);
      const r = await Promise.race([g.respondPlain(), g.wait(Math.max(left, 0)).then(() => null)]);
      if (!r) break;
      if (r.side === it.ans) { right++; g.feedback(''); } else { wrong++; g.feedback('Mistake, one point less', 'bad'); }
      g.progress((n - 1) / 3 + (now() - t0) / total / 3);
    }
    g._padHit = null;
    return { right, wrong, score: right - wrong };
  },
  async play(g) {
    /* respondPlain: like respond(), but it does not touch the time bar, which shows the whole round here */
    g.respondPlain = () => g.ask(done => { g._padHit = side => { g._padHit = null; done({ side }); }; });
    await g.say({ eyebrow: 'Round 1 of 3', title: 'Do your best', body: `<p>Check as many additions as you can in ${this.SECS} seconds. Press <b>Right</b> when the answer shown is correct and <b>Wrong</b> when it is not.</p><p>A correct answer gives one point. A mistake takes one point away.</p>`, btn: 'Start round 1' });
    g.status('Round 1 of 3');
    const r1 = await this.round(g, 1, 0);
    const target = Math.max(r1.score + 3, Math.ceil(r1.score * 1.2));
    const order = shuffle(['best', 'target']), rounds = {};
    for (let i = 0; i < 2; i++) {
      const kind = order[i], n = i + 2;
      if (kind === 'best') await g.say({ eyebrow: `Round ${n} of 3`, title: 'Do your best', body: `<p>It is the same job for ${this.SECS} seconds. Just do your best.</p>`, btn: `Start round ${n}` });
      else await g.say({ eyebrow: `Round ${n} of 3`, title: `Your target for this round is ${target} points`, body: `<p>You scored ${r1.score} in round 1. In this round, reach <b>${target} points</b> in ${this.SECS} seconds.</p><p>It is hard, and you can do it. Your score and your target will stay on the screen.</p>`, btn: `Start round ${n}` });
      g.status(`Round ${n} of 3`);
      rounds[kind] = await this.round(g, n, kind === 'target' ? target : 0);
    }
    return { first: r1.score, best: rounds.best.score, withTarget: rounds.target.score, target, targetCame: order[0] === 'target' ? 'second round' : 'third round', mistakesBest: rounds.best.wrong, mistakesTarget: rounds.target.wrong };
  },
  verdict(d) {
    return { showed: d.withTarget > d.best, line: `With "do your best" you scored ${d.best}. With a target of ${d.target} you scored ${d.withTarget}.` };
  },
  result(d) {
    const mx = Math.max(d.first, d.best, d.withTarget, d.target) * 1.1 || 1, f = v => v + ' points';
    return `
    <div class="block"><h3>Your three scores</h3>
      ${vsBars([
        { label: 'Round 1, "do your best"', you: d.first, pub: null, max: mx, fmt: f },
        { label: 'Later round, "do your best"', you: d.best, pub: null, max: mx, fmt: f },
        { label: `Later round, with a target of ${d.target}`, you: d.withTarget, pub: d.target, publabel: 'the target', max: mx, fmt: f }
      ], { pub: 'The target we gave you' })}
      <div class="reading">
        <p>${d.withTarget > d.best ? `You scored ${d.withTarget - d.best} more with a clear number to reach than with "do your best".` : d.withTarget === d.best ? 'You scored the same with a target and with "do your best".' : `You scored ${d.best - d.withTarget} less with the target than with "do your best" this time.`} Your target came in the ${d.targetCame}. Everyone gets a little faster with practice, so a target in the third round has a small advantage. We chose the order by chance so that this is fair across the whole class.</p>
        <p>In the studies the gain is real but not big. Across 141 experiments with 16,523 people, a goal improved the result by about a third of the usual spread between people (d = 0.34). That is like moving from the middle of a class of 100 to about rank 37.</p>
        <p><strong>What this means for your own day.</strong> "I will study Physics tonight" is "do your best". "I will solve problems 1 to 12 of the rotation sheet before dinner" is a target. You can count it, and you know when you are done.</p>
        <p>Set the target on the work and not on the marks. In a study of about 4,000 college students, a goal such as "I will do five practice papers" raised how much they did and how they scored. A goal such as "I will get an A" did very little.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You did the same job three times. Once we gave you a number to reach, which was higher than your first score. The other times we said only "do your best". We wanted to see if a clear, hard number makes you do more.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Locke and Latham (2002)</b> summed up 35 years of their research. People with a specific and difficult goal do more than people who are told to do their best.</li>
      <li><b>Epton, Currie and Armitage (2017)</b> combined only proper experiments: 141 papers, 384 results, 16,523 people. A goal improved behaviour by d = 0.34. The gain was bigger when the goal was hard, when it was told to other people, and when a group had it together.</li>
      <li><b>Kleingeld, van Mierlo and Arends (2011)</b> found the same for groups: a specific hard group goal beat a vague one (d = 0.80).</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, in hundreds of experiments. But the gain in proper experiments (0.34) is about half of what the older summaries reported.</span></div>
      <div class="status-row"><b>Challenged</b><span>Ordóñez and others (2009) argued that narrow goals make people ignore everything else, take risks and sometimes cheat. Clark and others (2020) tested about 4,000 students: goals about tasks (how many practice papers) worked, and goals about grades had only a small effect that could have been chance. In groups, a goal for each person alone made the group do worse (Kleingeld and others).</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds in part. A clear, hard goal helps on work that you can count. It helps less than the textbooks say, and it should be about what you will do.</span></div>
    </div></section>
  <section><h2>Two more results about goals</h2>
    <ul>
      <li><b>Keeping track helps.</b> Harkin and others (2016) combined 138 studies with 19,951 people. People who were made to check their progress more often reached their goals more (d = 0.40), and more so when they wrote the progress down or told someone.</li>
      <li><b>"If this happens, then I will do that."</b> Such plans help you remember to do one thing at the right moment (d of about 0.45 in memory tasks; a few more people in every hundred turned up to vote or got a flu shot). They did not help people keep going to the gym: a test with 877 gym members found no effect. So we did not make a game of it.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Locke, E. A., and Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation. <em>American Psychologist, 57</em>, 705–717. Abstract only.</li>
      <li>Epton, T., Currie, S., and Armitage, C. J. (2017). Unique effects of setting goals on behavior change. <em>Journal of Consulting and Clinical Psychology, 85</em>, 1182–1198. Abstract only.</li>
      <li>Kleingeld, A., van Mierlo, H., and Arends, L. (2011). <em>Journal of Applied Psychology, 96</em>, 1289–1304. Abstract only.</li>
      <li>Clark, D., Gill, D., Prowse, V., and Rush, M. (2020). <em>Review of Economics and Statistics, 102</em>, 648–663. Seen as the abstract of the working paper.</li>
      <li>Ordóñez, L. D., and others (2009). Goals gone wild. <em>Academy of Management Perspectives, 23</em>. Seen only in a summary.</li>
      <li>Harkin, B., and others (2016). <em>Psychological Bulletin, 142</em>, 198–229. Abstract only.</li>
      <li>Chen, X., and others (2015), <em>Psychiatry Research</em>; Milkman and others (2011), <em>PNAS</em>; Carrera and others (2018), <em>Journal of Health Economics</em>. Abstracts only.</li>
      <li>The task, the 45 seconds and the rule for the target (one fifth above your first score, and at least 3 more) are the lab's own. The rank in a class of 100 is our own conversion of d = 0.34.</li>
    </ul></section>`
};
