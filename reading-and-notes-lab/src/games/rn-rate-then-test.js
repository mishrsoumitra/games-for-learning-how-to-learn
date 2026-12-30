/* Reading and Notes Lab — game: Four short texts.
   Predicting your own score on a text against the score you get (metacomprehension:
   Yang et al. 2023; Prinz, Golke & Wittwer 2020). The texts and questions are the lab's own. */
const GAME = {
  id: 'rn-rate-then-test',
  title: 'Four short texts',
  kind: 'Read, predict, then answer',
  time: 'About 6 minutes',
  does: 'You read four short texts that each explain something. After each text you say how many of its three questions you will get right. Then you answer the questions.',
  card: 'Read four short texts. After each one, say how many of its three questions you will get right. Then answer them.',
  steps: [
    'You read a short text at your own speed.',
    'You say how many of the three questions on that text you expect to get right: 0, 1, 2 or 3.',
    'After all four texts, you answer the twelve questions. The texts are not shown again.'
  ],
  T: [
    { k: 'thunder', title: 'Lightning and thunder',
      text: 'Lightning and thunder happen at the same moment, but they do not reach you together. Light travels at about 300,000 kilometres per second, so you see the flash almost at once. Sound needs air to travel, and in air it covers only about 340 metres per second, which is roughly one kilometre in three seconds. So the thunder comes later, and the further away the lightning is, the longer the gap. People use this to judge a storm: count the seconds between the flash and the sound, and divide by three to get the distance in kilometres.',
      qs: [
        { id: 'th1', q: 'You see a flash and hear the thunder 9 seconds later. About how far away was the lightning?', options: ['3 kilometres', '1 kilometre', '9 kilometres', '27 kilometres'], right: 0 },
        { id: 'th2', q: 'A storm is moving towards you. What happens to the gap between each flash and its thunder?', options: ['It gets shorter', 'It gets longer', 'It stays the same', 'It first gets longer and then shorter'], right: 0 },
        { id: 'th3', q: 'An explosion happens on the Moon, which has no air. What would an astronaut standing nearby notice?', options: ['The flash, and no sound through the space around', 'The sound first, and then the flash', 'The flash and the sound at the same moment', 'The sound, and no flash'], right: 0 }
      ] },
    { k: 'ice', title: 'Why ice floats',
      text: 'Most liquids get denser as they cool, and their solid form sinks in the liquid. Water is different. As water cools it gets denser only until about 4 °C. Below that, its molecules begin to settle into an open pattern with gaps, and the water expands. Ice takes up about 9 percent more space than the water it came from, so it is lighter than water and floats. This is why a lake freezes from the top. The layer of ice keeps the cold air away from the water under it, and the water at the bottom stays at about 4 °C through the winter.',
      qs: [
        { id: 'ic1', q: 'A glass bottle is filled to the top with water, closed tightly and left in a freezer. What is most likely to happen?', options: ['The bottle cracks', 'The bottle is pulled inwards', 'Nothing changes', 'The ice sinks to the bottom of the bottle'], right: 0 },
        { id: 'ic2', q: 'In a lake with ice on top, where is the warmest water?', options: ['At the bottom', 'Just under the ice', 'In the middle', 'It is the same everywhere'], right: 0 },
        { id: 'ic3', q: 'Suppose ice were denser than water. What would happen to lakes in cold countries?', options: ['They would freeze from the bottom up, and could freeze solid', 'They would never freeze', 'They would freeze from the top, as now', 'Only their edges would freeze'], right: 0 }
      ] },
    { k: 'drug', title: 'Antibiotics and colds',
      text: 'Antibiotics kill bacteria, mostly by damaging parts that bacteria have and human cells do not have, such as the cell wall. A virus has no such parts. It is not a cell, and it works from inside our own cells. So an antibiotic does nothing against a cold or the flu, which are caused by viruses. Taking one anyway is not harmless. In any large group of bacteria, a few may by chance be able to resist the drug. The drug kills the others, the few that are left multiply, and the next infection is harder to treat.',
      qs: [
        { id: 'dr1', q: 'A drug destroys cell walls and nothing else. Why would it leave human cells unharmed?', options: ['Human cells have no cell wall', 'Human cell walls are too thick for it', 'Human cells repair their walls quickly', 'The drug cannot get into the human body'], right: 0 },
        { id: 'dr2', q: 'A doctor finds that a sore throat is caused by a virus. What would an antibiotic do for it?', options: ['It would not cure it', 'It would cure it slowly', 'It would cure it only at a high dose', 'It would cure it and stop it from coming back'], right: 0 },
        { id: 'dr3', q: 'Why do bacteria that resist a drug become common where the drug is used a lot?', options: ['The drug kills the others, so those that resist it are left to multiply', 'The drug teaches each bacterium how to resist it', 'Bacteria grow stronger each time they meet the drug', 'The drug turns into food for the bacteria'], right: 0 }
      ] },
    { k: 'sky', title: 'The colour of the sky',
      text: 'Sunlight is a mix of all colours. When it enters the air, the molecules of the gases scatter it in all directions, and they scatter light with a short wave much more strongly than light with a long wave. Blue light has a short wave and red light has a long one. So blue light is thrown across the whole sky and reaches your eye from every side. At sunset the light comes to you through a much thicker layer of air. Most of the blue has been scattered out of the beam on the way, and what is left looks orange and red.',
      qs: [
        { id: 'sk1', q: 'The Moon has no air. What colour is the sky in the daytime for a person standing on the Moon?', options: ['Black', 'Blue', 'White', 'Red'], right: 0 },
        { id: 'sk2', q: 'Why does the Sun look whiter at noon than at sunset?', options: ['At noon its light passes through less air', 'At noon the Sun is hotter', 'At noon the air scatters red light more strongly', 'At noon the Sun is closer to us'], right: 0 },
        { id: 'sk3', q: 'Suppose air scattered long waves more strongly than short ones. What colour would the sky be at midday?', options: ['Red', 'Blue', 'Green', 'Black'], right: 0 }
      ] }
  ],
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Four short texts, three questions on each', body: '<p>Each text explains one thing in about 90 words. Read it at your own speed, as many times as you like. Then say how many of its three questions you expect to get right.</p><p>The questions do not ask you to repeat a sentence. They ask you to use what the text explained.</p>', btn: 'Show me the first text' });
    const order = shuffle(this.T), pred = {}, got = {};
    for (let i = 0; i < order.length; i++) {
      const t = order[i]; g.status(`Text ${i + 1} of 4`); g.progress(i * 0.12);
      await g.read({ eyebrow: `Text ${i + 1} of 4 · ${t.title}`, text: `<p>${t.text}</p>`, min: 5, btn: 'I have read it' });
      pred[t.k] = await g.rate({ eyebrow: `Text ${i + 1} of 4 · ${t.title}`, title: 'How many of the 3 questions on this text will you get right?', lo: 0, hi: 3, loLabel: '0 = none of them', hiLabel: '3 = all three' });
    }
    await g.say({ eyebrow: 'The questions', title: 'Twelve questions, three on each text', body: '<p>Answer from what you understood. The texts are not shown again.</p>', btn: 'Start' });
    for (let i = 0; i < order.length; i++) {
      const t = order[i]; g.status(t.title);
      const ans = await g.questions(shuffle(t.qs), { label: t.title + ' · question', progress: [0.5 + i * 0.125, 0.625 + i * 0.125] });
      got[t.k] = ans.filter(a => a.right).length;
    }
    /* pairs of texts where both the prediction and the score differ: did they go the same way? */
    let same = 0, opp = 0; const ks = this.T.map(t => t.k);
    for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) { const dp = pred[ks[a]] - pred[ks[b]], ds = got[ks[a]] - got[ks[b]]; if (dp * ds > 0) same++; else if (dp * ds < 0) opp++; }
    const sum = o => ks.reduce((s, k) => s + o[k], 0);
    return { predicted: sum(pred), right: sum(got), pairsSame: same, pairsOpposite: opp, pred, got };
  },
  verdict(d) {
    return { showed: null, tag: 'Your predictions next to your scores', line: `You predicted ${d.predicted} of 12 right, and you got ${d.right} of 12 right.` };
  },
  result(d) {
    const f = v => v + ' of 3', rows = [];
    this.T.forEach(t => { rows.push({ label: t.title, you: d.got[t.k], pub: d.pred[t.k], publabel: 'you predicted', max: 3, fmt: f }); });
    const pairs = d.pairsSame + d.pairsOpposite;
    const diff = d.predicted - d.right;
    return `
    <div class="block"><h3>Your score on each text, and what you predicted</h3>
      ${vsBars(rows, { you: 'Your score', pub: 'Your own prediction' })}
      <div class="reading">
        <p>${diff > 0 ? `In total you expected ${diff} more right answers than you got.` : diff < 0 ? `In total you got ${-diff} more right answers than you expected.` : 'Your total prediction matched your total score.'}</p>
        <p>The more useful question is a different one: did you know <b>which</b> texts you had understood well and which you had not? ${pairs ? `We compared the texts two at a time. In ${pairs} pair${pairs === 1 ? '' : 's'}, both your prediction and your score were different for the two texts. In ${d.pairsSame} of them the text you rated higher was the one you scored higher on, and in ${d.pairsOpposite} it was the other way round.` : 'Your predictions or your scores were the same for all four texts, so this game cannot tell this time.'}</p>
        <p>In the studies, this match is weak. A summary of 115 studies with 15,889 readers found a link of r = .178 between how well people said they understood each text and how they scored on it. A link of 0 means no match at all, and 1 means a perfect match. Two other summaries found .24 and .14. With only four texts your own match is a rough figure, so we do not draw it next to these.</p>
        <p><strong>What this means for your reading.</strong> The feeling "I got this" at the end of a page comes mostly from how easy the page was to read. It is a poor guide to what you can do with the page. So don't decide what to revise by that feeling. Wait a while after reading, close the book, and write a few lines that explain the idea, or answer a question that makes you use it. Then decide.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>After each text you predicted your score on it, and then you took the test. We wanted to see how well your feeling of having understood a text matches what you can do with it. Researchers call this metacomprehension (a fancy word for judging your own understanding).</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Yang, Zhao, Yuan, Luo and Shanks (2023)</b> combined 115 studies with 15,889 readers. When readers got no help, the link between their ratings of the texts and their test scores on the texts was r = .178 on average. That is a weak link.</li>
      <li><b>Prinz, Golke and Wittwer (2020)</b> report an average of .24 from their own earlier summary. In the groups that got no help in the 26 comparisons they studied, it was .14.</li>
      <li><b>What makes the judgments better.</b> In the same study by Prinz and others, methods that make readers judge from the meaning of the text raised the link from .14 to .41 (g = 0.46). The methods that worked were: knowing that the test will ask you to use the ideas, writing a summary after a delay, and filling in a diagram after a delay. Writing a few keywords after a delay helped by a smaller amount. Explaining to yourself did not change the judgments reliably.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. Three separate summaries of the research agree: .18, .24 and .14.</span></div>
      <div class="status-row"><b>Challenged</b><span>The weak link has not been challenged. One hope did shrink. An early study found that keywords written after a delay made the judgments very accurate. Across later studies the gain from keywords is modest, and for school pupils alone it was not reliable. Better judgments also raise understanding itself only a little (g = 0.13).</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up: readers are poor judges of which texts they understood.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Yang, C., Zhao, W., Yuan, B., Luo, L., and Shanks, D. R. (2023). Mind the gap between comprehension and metacomprehension: Meta-analysis of metacomprehension accuracy and intervention effectiveness. <em>Review of Educational Research</em>. Abstract only.</li>
      <li>Prinz, A., Golke, S., and Wittwer, J. (2020). To what extent do situation-model-approach interventions improve relative metacomprehension accuracy? <em>Educational Psychology Review, 32</em>. Read in full, except the tables, which did not load. The .24 is from their other 2020 paper in <em>Educational Research Review</em>, which was not opened; we saw the figure quoted in this one.</li>
      <li>Thiede, K. W., Anderson, M. C. M., and Therriault, D. (2003), <em>Journal of Educational Psychology</em>; Thiede and others (2005); de Bruin and others (2011); Griffin, Wiley and Thiede (2019). Abstracts only.</li>
      <li>The four texts and the twelve questions are the lab's own. The studies ask for a rating of understanding. We ask for a predicted score out of 3, so that you can set it next to your real score.</li>
    </ul></section>`
};
