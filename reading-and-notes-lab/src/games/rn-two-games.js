/* Reading and Notes Lab — game: Two matches.
   What you already know about a subject against what you remember from a text on it
   (Schneider, Körkel & Weinert 1989; Recht & Leslie 1988). Both passages are the lab's own. */
const GAME = {
  id: 'rn-two-games',
  title: 'Two matches',
  kind: 'Read, then write what you remember',
  time: 'About 6 minutes',
  does: 'You read how two matches ended, one in cricket and one in baseball. Each account stays on the screen for 45 seconds. Then you write down what happened in each match.',
  card: 'Read how a cricket match and a baseball match ended, for 45 seconds each. Then write down what happened in each one.',
  steps: [
    'You say how well you know cricket and how well you know baseball, from 1 to 7.',
    'You read the two accounts, one after the other, for 45 seconds each.',
    'You get one minute for each match to write down what happened.',
    'At the end you check your own writing against a list of ten things that happened in each match.'
  ],
  READ: 45, WRITE: 60,
  P: {
    cricket: {
      name: 'cricket', title: 'The cricket match',
      text: 'Riverside needed 14 runs from the last two overs, with three wickets in hand. Mehta bowled the nineteenth over. His first ball was a yorker, and Rao could only dig it out for a single. The next ball was short, and D\'Souza pulled it over square leg for six. Then Mehta bowled a slower ball. D\'Souza went for another big shot, got a top edge and was caught at deep midwicket. The new batter, Khan, blocked two balls and took a single off the last one. That left six to get from the final over, bowled by the left-arm spinner Pillai. Khan missed the first two balls. He swept the third for two and pushed the fourth for a single. Rao drove the fifth ball straight back past the bowler for four, and Riverside won with a ball to spare.',
      ideas: ['Riverside needed 14 runs from the last two overs', 'Mehta bowled the nineteenth over', 'Rao dug out a yorker for a single', 'D\'Souza pulled a short ball for six', 'D\'Souza was caught at deep midwicket off a slower ball', 'Khan blocked two balls and then took a single', 'Six were needed from the final over, bowled by the spinner Pillai', 'Khan missed the first two balls of that over', 'Khan swept for two and then took a single', 'Rao hit the fifth ball for four, and Riverside won with a ball to spare']
    },
    baseball: {
      name: 'baseball', title: 'The baseball match',
      text: 'The Herons were two runs behind when they came to bat in the bottom of the ninth, the last inning. Alvarez was pitching. His first pitch was low and inside, and Ross could only ground it through the left side for a single. The next pitch was high, and Dunn hit it over the left-field fence for a home run that tied the game. Then Alvarez threw a change-up. Baker swung too early, popped the ball up and was caught by the shortstop. The new batter, Kemp, fell behind by two strikes and still drew a walk. That brought in a new pitcher, the left-hander Ortiz. Kemp stole second base on his first pitch. Lopez struck out swinging. Nash lined the next pitch into right field, Kemp ran home from second, and the Herons won with an out to spare.',
      ideas: ['The Herons were two runs behind in the bottom of the ninth', 'Alvarez was pitching', 'Ross grounded a low pitch through the left side for a single', 'Dunn hit a high pitch over the fence for a home run that tied the game', 'Baker popped up a change-up and was caught by the shortstop', 'Kemp fell behind by two strikes and still drew a walk', 'A new pitcher came in, the left-hander Ortiz', 'Kemp stole second base', 'Lopez struck out swinging', 'Nash hit into right field, Kemp ran home from second, and the Herons won']
    }
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two matches, 45 seconds each', body: `<p>You will read how a cricket match ended and how a baseball match ended. The two accounts are the same length, and both are in plain English.</p><p>First tell us how well you know each game.</p>`, btn: 'Go on' });
    const know = {};
    for (const k of ['cricket', 'baseball']) know[k] = await g.rate({ eyebrow: 'Before you read', title: `How well do you know ${k}?`, loLabel: '1 = I don\'t know the rules', hiLabel: '7 = I follow it closely' });
    const order = shuffle(['cricket', 'baseball']), out = {};
    for (let i = 0; i < 2; i++) {
      const p = this.P[order[i]]; g.status(`Match ${i + 1} of 2`); g.progress(i * 0.2);
      await g.say({ eyebrow: `Match ${i + 1} of 2`, title: p.title, body: `<p>The account stays on the screen for ${this.READ} seconds. Read it carefully.</p>`, btn: 'Start reading' });
      await g.read({ eyebrow: p.title, text: `<p>${p.text}</p>`, secs: this.READ });
    }
    for (let i = 0; i < 2; i++) {
      const k = order[i], p = this.P[k]; g.status('Write what you remember'); g.progress(0.4 + i * 0.2);
      const w = await g.write({ eyebrow: p.title, title: `Write down what happened at the end of the ${k} match`, body: `<p>You have ${this.WRITE} seconds. Write what happened, in the order it happened. Short lines are fine.</p>`, secs: this.WRITE, rows: 7, btn: 'I can\'t remember any more' });
      out[k] = { text: w.text, position: i + 1 };
    }
    g.status('Check your own writing'); g.progress(0.8);
    await g.say({ eyebrow: 'Now you check your own writing', title: 'Ten things happened in each match', body: '<p>You will see what you wrote, with a list of ten things that happened. Tick each one that your writing has, in any words. Be strict with yourself. Nobody else sees this.</p>', btn: 'Check the first match' });
    for (const k of order) {
      const p = this.P[k];
      const t = await g.tick({ eyebrow: p.title, title: 'Tick everything that is in what you wrote', keep: `<h4>What you wrote</h4><p>${out[k].text ? esc(out[k].text).replace(/\n/g, '<br>') : '(You wrote nothing.)'}</p>`, items: p.ideas, btn: 'Done' });
      out[k].got = t.filter(Boolean).length;
    }
    return { knowCricket: know.cricket, knowBaseball: know.baseball, gotCricket: out.cricket.got, gotBaseball: out.baseball.got, readFirst: order[0], wroteCricket: out.cricket.text, wroteBaseball: out.baseball.text };
  },
  better(d) { return d.knowCricket > d.knowBaseball ? 'cricket' : d.knowBaseball > d.knowCricket ? 'baseball' : null; },
  verdict(d) {
    const b = this.better(d), line = `You remembered ${d.gotCricket} of 10 things from the cricket match and ${d.gotBaseball} of 10 from the baseball match.`;
    if (!b) return { showed: null, tag: 'You said you know both games equally well', line };
    const hi = b === 'cricket' ? d.gotCricket : d.gotBaseball, lo = b === 'cricket' ? d.gotBaseball : d.gotCricket;
    return { showed: hi > lo, line };
  },
  result(d) {
    const pc = v => Math.round(v * 100) + '%', b = this.better(d);
    const rows = [
      { label: `Cricket (you know it ${d.knowCricket} of 7)`, you: d.gotCricket / 10, max: 1, fmt: pc },
      { label: `Baseball (you know it ${d.knowBaseball} of 7)`, you: d.gotBaseball / 10, max: 1, fmt: pc }
    ];
    const hi = b === 'baseball' ? 1 : 0;
    rows[hi].pub = 19.4 / 36; rows[hi].publabel = 'children who knew the game';
    rows[1 - hi].pub = 13.3 / 36; rows[1 - hi].publabel = 'children who did not';
    return `
    <div class="block"><h3>How much of each match you remembered</h3>
      ${vsBars(rows, { pub: 'Schneider, Körkel and Weinert (1989): 12-year-olds recalling a football story, share of 36 ideas' })}
      <div class="reading">
        <p>You read the ${d.readFirst} match first. Both accounts have the same number of sentences, and each sentence in one has a partner in the other: a first ball and a first pitch, a six and a home run, a catch and a catch.</p>
        <p>${b ? `You said you know ${b} better. ` : ''}When you know a game, each sentence joins something you already have. "Pulled it over square leg for six" is one picture for a person who watches cricket. For a person who has never seen baseball, "fell behind by two strikes and still drew a walk" is ten separate words to hold.</p>
        <p><strong>What this means for your reading.</strong> When a chapter feels impossible to remember, you are often short of background and not short of memory. Go back one step. Read an easier account of the same topic first, or watch a short lecture on it, and then read the hard chapter. And every chapter that you learn well now makes the next one easier to read.</p>
        <p>This is one run by one person, and you marked your own writing. Your result can go either way. In the studies the result is the average of many readers.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You read two accounts that were built to match, sentence for sentence. One was about a game that most students in India know well. The other was about a game that most have never watched. We wanted to see if you remember more from a text when you already know its subject.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Schneider, Körkel and Weinert (1989)</b> read a story about a football match to German children in grades 3, 5 and 7. Some of the children knew football well and some did not. In the second study (185 children), the grade 7 children who knew football recalled about 19 of the 36 ideas in the story. Those who did not know football recalled about 13. The children's general verbal ability explained 1% to 3% of the differences in the scores. What they knew about football explained more than 25%.</li>
      <li><b>Recht and Leslie (1988)</b> did the same kind of study with 64 pupils in the United States and a text about baseball. The pupils who knew baseball remembered more of it, whether they were strong or weak readers.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, for the main result. Studies with football, with baseball, with children and with adults all found that people who know a subject remember more from a text about it.</span></div>
      <div class="status-row"><b>Challenged</b><span>One part was. The baseball study is often quoted as "knowledge matters and reading skill does not". That rests on groups of 16 pupils, with the weakest readers left out, and nobody has repeated it in the same form. The authors of the football study say that their story was easy, and that with harder texts reading skill matters more. On a test where the children only had to recognise sentences, those who knew football did no better.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up that knowing the subject helps you remember a text. It did not hold up that reading skill makes no difference.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Schneider, W., Körkel, J., and Weinert, F. E. (1989). Domain-specific knowledge and memory performance: A comparison of high- and low-aptitude children. <em>Journal of Educational Psychology, 81</em>, 306–312. Read in full (scanned author copy). The grey bars are the grade 7 means from its Table 2: 19.00 and 19.80 for the children who knew football, 13.09 and 13.54 for those who did not.</li>
      <li>Recht, D. R., and Leslie, L. (1988). Effect of prior knowledge on good and poor readers' memory of text. <em>Journal of Educational Psychology, 80</em>, 16–20. Not opened. We know it from the description in Schneider and others (1989) and from summaries by Seidenberg (2020) and Shanahan.</li>
      <li>The two accounts, the 45 seconds and the lists of ten things are the lab's own. The studies compared different people. The game compares two subjects inside one person, so it is our own version and not a repeat of a study. You mark your own writing, which is less exact than a trained marker.</li>
    </ul></section>`
};
