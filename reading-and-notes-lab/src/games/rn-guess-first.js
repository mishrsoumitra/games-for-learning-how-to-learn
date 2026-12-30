/* Reading and Notes Lab — game: Three questions before you read.
   Questions answered before reading (prequestions) against plain reading
   (St. Hilaire, Chan & Ahn 2024; Pan & Carpenter 2023; Richland, Kornell & Kao 2009).
   Both passages and all questions are the lab's own. */
const GAME = {
  id: 'rn-guess-first',
  title: 'Three questions before you read',
  kind: 'Guess, read, then answer',
  time: 'About 6 minutes',
  does: 'You read two short passages for one minute each. Before one of them, you first try to answer three questions about it. At the end you answer six questions on each passage.',
  card: 'Read two short passages for one minute each. Before one of them you try to answer three questions. At the end you answer six questions on each.',
  steps: [
    'Before one passage you get three questions. You have not read the passage yet, so you have to guess. Most of your guesses will be wrong, and that is expected.',
    'You read each passage for 60 seconds.',
    'After a short break with three sums, you answer six questions on each passage.'
  ],
  READ: 60,
  P: {
    octopus: {
      title: 'The octopus',
      text: 'An octopus has three hearts. Two of them push blood through the gills, and the third sends it round the rest of the body. The blood is blue, because it carries oxygen with copper, not with iron as ours does. The animal has about 500 million nerve cells. About two thirds of them are not in the head at all. They are in the eight arms, so each arm can feel, taste and move partly on its own. An octopus has no bones. The only hard part of its body is a beak, like a parrot\'s, in the middle of the arms, so it can squeeze through any hole that is wider than its beak. Its skin holds thousands of small bags of colour that muscles open and close, and with them it can change colour in less than a second. For such a clever animal, its life is short. Most kinds live only one or two years. The female guards her eggs without eating, and she dies soon after they hatch.',
      sets: [[
        { id: 'o1', q: 'How many hearts does an octopus have?', options: ['Three', 'One', 'Two', 'Four'], right: 0 },
        { id: 'o2', q: 'What is the only hard part of an octopus\'s body?', options: ['A beak', 'A skull', 'A shell under the skin', 'Its teeth'], right: 0 },
        { id: 'o3', q: 'How long do most kinds of octopus live?', options: ['One or two years', 'A few weeks', 'Five to ten years', 'About twenty years'], right: 0 }
      ], [
        { id: 'o4', q: 'Why is the blood of an octopus blue?', options: ['It carries oxygen with copper', 'The water it lives in is very cold', 'It has very little oxygen in it', 'A blue colour from the skin gets into it'], right: 0 },
        { id: 'o5', q: 'Where are about two thirds of an octopus\'s nerve cells?', options: ['In the arms', 'In the head', 'In the skin', 'Around the stomach'], right: 0 },
        { id: 'o6', q: 'How does an octopus change colour?', options: ['Muscles open and close small bags of colour in the skin', 'More or less blood flows into the skin', 'The skin takes up colour from the water around it', 'It grows a new layer of skin'], right: 0 }
      ]]
    },
    bamboo: {
      title: 'Bamboo',
      text: 'Bamboo looks like a tree, but it is a grass. Its stem is hollow, with a solid wall across it at each joint, and this makes it light and very strong. A bamboo shoot comes out of the ground already as thick as it will ever be. It does not grow wider with age as a tree trunk does. It only grows taller, and it does this fast: some kinds can add about 90 centimetres in one day. A stem reaches its full height in a few months. Many kinds of bamboo flower very rarely. One kind that covers the hills of Mizoram flowers about once in 48 years. All the plants flower in the same season, drop their seeds and die. The seeds are food for rats, and the number of rats rises sharply. When the seeds are finished, the rats eat the rice in the fields. This has led to famine in Mizoram, the last time between 2006 and 2008, and people there call it mautam. India is among the countries with the most bamboo in the world.',
      sets: [[
        { id: 'b1', q: 'What kind of plant is bamboo?', options: ['A grass', 'A tree', 'A fern', 'A palm'], right: 0 },
        { id: 'b2', q: 'About how much can some kinds of bamboo grow in one day?', options: ['90 centimetres', '9 centimetres', '30 centimetres', '3 metres'], right: 0 },
        { id: 'b3', q: 'How often does the bamboo of the Mizoram hills flower?', options: ['About once in 48 years', 'Every year', 'About once in 12 years', 'About once in 100 years'], right: 0 }
      ], [
        { id: 'b4', q: 'How thick is a bamboo shoot when it comes out of the ground?', options: ['As thick as it will ever be', 'As thin as a finger, and it thickens for years', 'About half its final thickness', 'It depends on the rain that year'], right: 0 },
        { id: 'b5', q: 'What happens to the bamboo plants after they flower?', options: ['They drop their seeds and die', 'They grow faster than before', 'They flower again the next year', 'Their stems become solid'], right: 0 },
        { id: 'b6', q: 'Why has the flowering of bamboo led to famine?', options: ['Rats multiply on the seeds and then eat the rice', 'The dead bamboo poisons the soil of the fields', 'People eat the seeds and fall ill', 'The dry bamboo catches fire and burns the fields'], right: 0 }
      ]]
    }
  },
  async sums(g) {
    for (let i = 0; i < 3; i++) {
      const a = 30 + rnd(60), b = 11 + rnd(18); g.expectNumber = a - b;
      await g.number({ eyebrow: `A short break · sum ${i + 1} of 3`, title: `${a} − ${b} = ?`, min: -200, max: 200 });
    }
    g.expectNumber = null;
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two passages, one minute each', body: '<p>You will read about an animal and about a plant. Each passage stays on the screen for 60 seconds. Read it carefully, as you would read a page of a textbook.</p><p>The questions on both passages come at the end.</p>', btn: 'Go on' });
    const order = shuffle(['octopus', 'bamboo']), asked = pick(order), setAsked = rnd(2), guesses = [];
    for (let i = 0; i < 2; i++) {
      const k = order[i], p = this.P[k]; g.status(`Passage ${i + 1} of 2`); g.progress(i * 0.2);
      if (k === asked) {
        await g.say({ eyebrow: `Passage ${i + 1} of 2 · ${p.title}`, title: 'First, three questions', body: '<p>You have not read the passage, so you cannot know the answers. Write your best guess for each one. A wrong guess is fine.</p>', btn: 'Show me the first question' });
        for (let j = 0; j < 3; j++) {
          const q = p.sets[setAsked][j];
          const w = await g.write({ eyebrow: `Before you read · question ${j + 1} of 3`, title: q.q, rows: 2, minChars: 1, err: 'Write a guess, even a wild one.', placeholder: 'Your guess', btn: 'That is my guess' });
          guesses.push(w.text);
        }
        await g.say({ eyebrow: p.title, title: 'Now read the passage', body: `<p>It stays on the screen for ${this.READ} seconds.</p>`, btn: 'Start reading' });
      } else {
        await g.say({ eyebrow: `Passage ${i + 1} of 2 · ${p.title}`, title: 'Read this passage', body: `<p>There are no questions before this one. It stays on the screen for ${this.READ} seconds.</p>`, btn: 'Start reading' });
      }
      await g.read({ eyebrow: p.title, text: `<p>${p.text}</p>`, secs: this.READ });
    }
    g.status('A short break'); g.progress(0.45);
    await this.sums(g);
    await g.say({ eyebrow: 'The questions', title: 'Six questions on each passage', body: '<p>Answer from memory. If you don\'t know, choose the answer that seems most likely.</p>', btn: 'Start' });
    const score = {};
    for (let i = 0; i < 2; i++) {
      const k = order[i], p = this.P[k]; g.status(p.title);
      const ans = await g.questions(shuffle(p.sets[0].concat(p.sets[1])), { label: p.title + ' · question', progress: [0.5 + i * 0.22, 0.72 + i * 0.22] });
      const right = set => ans.filter(a => a.right && set.some(q => q.id === a.id)).length;
      score[k] = [right(p.sets[0]), right(p.sets[1])];
    }
    const plain = asked === 'octopus' ? 'bamboo' : 'octopus';
    const th = await g.choose({ eyebrow: 'One last question', title: 'Which passage do you think you learned better?', options: [{ label: this.P[asked].title + ', where I guessed first', value: 'asked' }, { label: this.P[plain].title + ', which I only read', value: 'plain' }, { label: 'Both about the same', value: 'same' }] });
    return { askedPassage: this.P[asked].title, plainPassage: this.P[plain].title, askedRight: score[asked][setAsked], notAskedRight: score[asked][1 - setAsked], plainRight: score[plain][0] + score[plain][1], thought: th.value, askedCame: order[0] === asked ? 'first' : 'second', guesses: guesses.join(' | ') };
  },
  verdict(d) {
    return { showed: d.askedRight / 3 > d.plainRight / 6, line: `You got ${d.askedRight} of 3 right on the questions you had guessed at before reading, and ${d.plainRight} of 6 on the passage you only read.` };
  },
  result(d) {
    const pc = v => Math.round(v * 100) + '%';
    const th = d.thought === 'asked' ? 'the passage where you guessed first' : d.thought === 'plain' ? 'the passage you only read' : 'both about the same';
    return `
    <div class="block"><h3>Your answers at the end</h3>
      ${vsBars([
        { label: `${d.askedPassage}: the 3 questions you guessed at first`, you: d.askedRight / 3, max: 1, fmt: pc },
        { label: `${d.askedPassage}: the 3 other questions`, you: d.notAskedRight / 3, max: 1, fmt: pc },
        { label: `${d.plainPassage}: all 6 questions, no guessing first`, you: d.plainRight / 6, max: 1, fmt: pc }
      ], { pub: false })}
      <div class="reading">
        <p>The passage with the three questions came ${d.askedCame}. When we asked which passage you learned better, you said: ${th}.</p>
        <p>In the studies, a question that you try to answer before you read makes you remember the answer to that question better. The gain is about half of the usual spread between people (g = 0.54, from 97 comparisons). The rest of the passage gains nothing (g = 0.04). So expect your first bar to be the longest, and the second bar to be about as long as the third.</p>
        <p>We show no grey bars, because the combined study gives sizes of effects and no percentages.</p>
        <p><strong>What this means for your reading.</strong> Before you read a section of a textbook, turn to the questions at the end of the chapter. Try to answer them, and write your guesses down. Then read. Your wrong guesses are not a problem. Pick questions on the parts that matter most, because the guessing helps only the parts you asked about.</p>
        <p>Three questions are very few. One person's result can go either way.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>Before one passage you had to guess the answers to three questions. Before the other you did nothing. Both passages were on the screen for the same time. At the end we asked the three questions you had guessed at, three questions on other parts of the same passage, and six questions on the passage you only read.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Richland, Kornell and Kao (2009)</b> ran five experiments with an essay about vision. Readers who first tried to answer questions remembered those points better than readers who got extra reading time. They got three quarters or more of the questions wrong before reading, and it still helped.</li>
      <li><b>St. Hilaire, Chan and Ahn (2024)</b> combined the studies, with a plan registered in advance. For the content that was asked about, the gain was g = 0.54 over 97 comparisons (g is the gain measured against the usual spread between people; 0.5 is a medium gain). For the content that was not asked about, the gain over 91 comparisons was g = 0.04, which is nothing. For text it was −0.005.</li>
      <li><b>Pan and Carpenter (2023)</b> reviewed more than 60 papers and came to the same picture. The gain for asked content lasted at least seven days in studies with text.</li>
      <li>In one survey, 78% of people rated plain reading as the better method. Learners do not expect guessing to help.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, many times. The gain for the questions that were asked is one of the steady results in this field.</span></div>
      <div class="status-row"><b>Challenged</b><span>Two wider claims were. First, that questions before reading make you read the whole text better: this failed for text (it showed in one of the five experiments of 2009, and in none of five experiments in 2019). Second, an old review said that such questions harm memory for the rest of the text. The 2024 study finds no harm on average.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up for the content you ask about. It did not hold up for the rest of the text.</span></div>
    </div></section>
  <section><h2>One limit of this game</h2>
    <p>You spent extra time on the passage with the questions, because guessing takes time. The better studies give that time back to the plain passage as extra reading. We kept the reading time equal, so a part of any gain in your result may come from the extra time.</p></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>St. Hilaire, K. J., Chan, J. C. K., and Ahn, D. (2024). Guessing as a learning intervention: A meta-analytic review of the prequestion effect. <em>Psychonomic Bulletin and Review, 31</em>, 411–441. Read in full, except the tables, which did not load.</li>
      <li>Pan, S. C., and Carpenter, S. K. (2023). Prequestioning and pretesting effects: A review. <em>Educational Psychology Review, 35</em>, article 97. Read in full.</li>
      <li>Richland, L. E., Kornell, N., and Kao, L. S. (2009). The pretesting effect. <em>Journal of Experimental Psychology: Applied, 15</em>, 243–257. Abstract only. The "three quarters wrong" is quoted in Pan and Carpenter.</li>
      <li>James, K. K., and Storm, B. C. (2019). <em>Journal of Experimental Psychology: Applied, 25</em>, 576–587. Abstract only.</li>
      <li>Hamaker, C. (1986). <em>Review of Educational Research, 56</em>, 212–242. Abstract only.</li>
      <li>The 78%: Yang and others (2017), seen only as described in Pan and Carpenter.</li>
      <li>The two passages, the twelve questions and the 60 seconds are the lab's own.</li>
    </ul></section>`
};
