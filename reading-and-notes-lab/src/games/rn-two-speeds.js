/* Reading and Notes Lab — game: One page, then one word at a time.
   Reading at your own pace against one word at a time at 600 words per minute
   (Rayner et al. 2016; Schotter, Tran & Rayner 2014; Acklin & Papesh 2017; Brysbaert 2019).
   Both passages and all questions are the lab's own. */
const GAME = {
  id: 'rn-two-speeds',
  title: 'One page, then one word at a time',
  kind: 'Read, then answer six questions',
  time: 'About 5 minutes',
  does: 'You read two short passages. One is a normal page that you read at your own speed. The other comes one word at a time, quickly, in the middle of the screen. After each one you answer six questions.',
  card: 'Read one passage as a normal page and one that comes one word at a time. Answer six questions after each.',
  steps: [
    'One passage is shown as a page. Read it once at your normal speed and press the button when you reach the end. We time you.',
    'The other passage is shown one word at a time. You cannot stop it or go back.',
    'After each passage you answer six questions about it.'
  ],
  WPM: 600,
  P: {
    honey: {
      title: 'How bees make honey',
      text: 'Honey starts as nectar, a thin sugary liquid that flowers make to attract insects. A worker bee sucks up the nectar with her long tongue and stores it in a second stomach, called the honey stomach, which is separate from the stomach she uses for her own food. On one trip she may visit up to a hundred flowers. Back at the hive she passes the nectar, mouth to mouth, to younger bees who work inside. These house bees chew it for about half an hour. Enzymes from their bodies break the large sugar, sucrose, into two smaller sugars, glucose and fructose. At this stage the liquid is still about 70 percent water, and it would ferment if it were left like that. So the bees spread it in the wax cells of the comb and fan it with their wings. The moving air dries it until less than 20 percent is water. Then they seal each cell with a lid of wax. Sealed honey keeps for years, because so little water is left that bacteria and moulds cannot grow in it. A worker bee makes only about a twelfth of a teaspoon of honey in her whole life, which in summer lasts about six weeks.',
      main: [
        { id: 'h-m1', q: 'What do the house bees do to the nectar?', options: ['They break down its sugar and dry it', 'They store it in the comb as it is', 'They mix it with wax to make it thick', 'They feed all of it to the queen'], right: 0 },
        { id: 'h-m2', q: 'Why does sealed honey keep for years?', options: ['It has too little water for bacteria and moulds to grow', 'The wax lid kills bacteria', 'The bees keep cleaning it', 'It is too cold inside the comb'], right: 0 },
        { id: 'h-m3', q: 'Why do the bees fan the comb with their wings?', options: ['To dry the water out of the liquid', 'To keep the queen cool', 'To spread the smell of the hive', 'To harden the wax'], right: 0 }
      ],
      detail: [
        { id: 'h-d1', q: 'About how much of the liquid is water before the bees dry it?', options: ['About 70 percent', 'About 20 percent', 'About 50 percent', 'About 90 percent'], right: 0 },
        { id: 'h-d2', q: 'Which sugar do the enzymes break into two smaller sugars?', options: ['Sucrose', 'Glucose', 'Fructose', 'Lactose'], right: 0 },
        { id: 'h-d3', q: 'How much honey does one worker bee make in her whole life?', options: ['About a twelfth of a teaspoon', 'About one teaspoon', 'About half a teaspoon', 'About a tablespoon'], right: 0 }
      ]
    },
    sea: {
      title: 'Why the sea is salty',
      text: 'Sea water is salty because of rain, rock and time. Rain water is slightly acidic, because it takes up a little carbon dioxide from the air as it falls. On land, this weak acid slowly breaks down rocks and frees minerals from them. Rivers carry these dissolved minerals to the sea. River water does not taste salty, because the amount in it is very small. But rivers have been flowing into the oceans for billions of years. A second source lies on the sea floor, where hot water comes out of cracks called hydrothermal vents and brings dissolved minerals with it. When the sun warms the sea, only the water goes up into the air as vapour. The salt stays behind. So the water goes round and round, and the salt collects. Today a litre of sea water holds about 35 grams of salt. Most of it is the two parts of common salt, sodium and chloride. The oceans are not getting saltier now, because salt also leaves the water. It settles into the mud on the sea floor, and it is left behind in thick layers when a shallow sea dries up. The Dead Sea, which has no outlet, is nearly ten times as salty as the ocean.',
      main: [
        { id: 's-m1', q: 'How does salt from the land reach the sea?', options: ['Rain breaks down rocks, and rivers carry the minerals', 'Wind blows salt dust from deserts into the sea', 'Rivers wash salt out of the soil of farms', 'Waves grind salt out of the rocks on the coast'], right: 0 },
        { id: 's-m2', q: 'Why does the salt collect in the sea?', options: ['Only the water leaves as vapour, and the salt stays', 'Salt is too heavy for rivers to carry away', 'Sea animals make salt all the time', 'Cold water at the bottom holds the salt down'], right: 0 },
        { id: 's-m3', q: 'Why are the oceans not getting saltier now?', options: ['Salt also leaves the water, into mud and dried-up seas', 'Rivers have stopped carrying minerals', 'Rain now washes the salt out of the sea', 'Sea animals eat the extra salt'], right: 0 }
      ],
      detail: [
        { id: 's-d1', q: 'About how much salt is in a litre of sea water?', options: ['35 grams', '3.5 grams', '15 grams', '70 grams'], right: 0 },
        { id: 's-d2', q: 'What makes rain water slightly acidic?', options: ['Carbon dioxide from the air', 'Sulphur from volcanoes', 'Salt spray from the sea', 'Dust from the land'], right: 0 },
        { id: 's-d3', q: 'How salty is the Dead Sea, compared with the ocean?', options: ['Nearly ten times as salty', 'About twice as salty', 'About five times as salty', 'About thirty times as salty'], right: 0 }
      ]
    }
  },
  css: `.rsvp{font-size:clamp(34px,9cqw,64px);line-height:1.2;font-weight:550;text-align:center;min-height:1.3em;padding:48px 0}`,
  async stream(g, p) {
    const words = p.text.split(/\s+/), gap = 60000 / this.WPM;
    g.html(`<div class="q-eyebrow">${p.title}</div><div class="rsvp" id="rsvp">&nbsp;</div><p class="q-note">Keep your eyes on the middle of the screen.</p>`);
    const el = $('#rsvp');
    await g.wait(700);
    for (let i = 0; i < words.length; i++) { el.textContent = words[i]; if (i % 20 === 0) g.progress(g._base + 0.15 * i / words.length); await g.wait(gap); }
    el.innerHTML = '&nbsp;';
    await g.wait(400);
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two passages, shown in two ways', body: '<p>You will read two short passages that explain something. After each one you answer six questions from memory.</p><p>Read to understand. Don\'t rush and don\'t memorise.</p>', btn: 'Go on' });
    const keys = shuffle(['honey', 'sea']), modes = shuffle(['page', 'stream']), out = {};
    for (let i = 0; i < 2; i++) {
      const p = this.P[keys[i]], mode = modes[i], words = p.text.split(/\s+/).length; g._base = i * 0.5;
      g.status(`Passage ${i + 1} of 2`); g.progress(g._base);
      let wpm = this.WPM;
      if (mode === 'page') {
        await g.say({ eyebrow: `Passage ${i + 1} of 2`, title: 'This passage is a normal page', body: '<p>Read it once, from the first word to the last, at the speed you would read a textbook. Press the button as soon as you reach the end.</p>', btn: 'Show me the page' });
        const ms = await g.read({ eyebrow: p.title, text: `<p>${p.text}</p>`, min: 10, btn: 'I have reached the end' });
        wpm = Math.round(words / (ms / 60000));
      } else {
        await g.say({ eyebrow: `Passage ${i + 1} of 2`, title: 'This passage comes one word at a time', body: `<p>Each word is shown for a tenth of a second in the middle of the screen. That is ${this.WPM} words in a minute. You cannot stop it and you cannot go back. It takes about 20 seconds.</p>`, btn: 'Start' });
        await this.stream(g, p);
      }
      const qs = shuffle(p.main.concat(p.detail));
      const ans = await g.questions(qs, { progress: [g._base + 0.2, g._base + 0.5] });
      const right = set => ans.filter(a => a.right && set.some(q => q.id === a.id)).length;
      out[mode] = { main: right(p.main), detail: right(p.detail), wpm, passage: keys[i], position: i + 1 };
    }
    return { pageMain: out.page.main, pageDetail: out.page.detail, streamMain: out.stream.main, streamDetail: out.stream.detail, yourWpm: out.page.wpm, pagePassage: this.P[out.page.passage].title, streamPassage: this.P[out.stream.passage].title, pageCame: out.page.position === 1 ? 'first' : 'second' };
  },
  verdict(d) {
    const a = d.pageMain + d.pageDetail, b = d.streamMain + d.streamDetail;
    return { showed: a > b, line: `You got ${a} of 6 right after the normal page and ${b} of 6 after the passage that came one word at a time.` };
  },
  result(d) {
    const f = v => v + ' of 3', fast = d.yourWpm > 450;
    return `
    <div class="block"><h3>Your answers, by kind of question</h3>
      ${vsBars([
        { label: 'Normal page, main ideas', you: d.pageMain, max: 3, fmt: f },
        { label: 'Normal page, details', you: d.pageDetail, max: 3, fmt: f },
        { label: 'One word at a time, main ideas', you: d.streamMain, max: 3, fmt: f },
        { label: 'One word at a time, details', you: d.streamDetail, max: 3, fmt: f }
      ], { pub: false })}
    </div>
    <div class="block"><h3>Your reading speed on the normal page</h3>
      ${cells([{ k: 'You', v: d.yourWpm + ' words a minute', d: fast ? 'This is faster than careful reading. You may have skimmed.' : 'One reading of about 200 words' }, { k: 'Average adult', v: '238 words a minute', d: 'Non-fiction, read silently for understanding' }, { k: 'Most adults', v: '175 to 300', d: 'The same summary of 190 studies' }, { k: 'The word stream', v: this.WPM + ' words a minute', d: 'What speed-reading apps offer' }])}
      <div class="reading">
        <p>You read "${d.pagePassage}" as a normal page, and it came ${d.pageCame}. You read "${d.streamPassage}" one word at a time.</p>
        <p>On a page your eyes do not move forward all the time. About one time in ten they go back to a word you have already passed, because something did not make sense. A word stream takes that away. It also sets one speed for every word, the easy ones and the hard ones.</p>
        <p>We show no grey bars for the questions, because we did not see the scores of the published studies, only their conclusions. Three research groups found that people understand less from a fast word stream than from a page.</p>
        <p><strong>What this means for your reading.</strong> No method lets you read a textbook at double speed and understand as much. When you need to go faster, skim on purpose: read the headings, the first sentence of each paragraph and the summary, and accept that you will get the main ideas and lose the details. When you need the details, read at your normal speed and go back when a sentence is not clear. Going back is part of reading.</p>
        <p>Two passages and twelve questions are a small test. One person's result can go either way.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You read one passage at your own speed, on a page where you could go back. You read another at 600 words a minute, one word at a time, where you could not go back. We wanted to see what the higher speed costs you in understanding.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Rayner, Schotter, Masson, Potter and Treiman (2016)</b> went through the research on reading and on speed reading. Their conclusion: people are unlikely to double or triple their reading speed, from about 250 to 500 or 750 words a minute, and still understand as well. More speed costs understanding.</li>
      <li><b>Schotter, Tran and Rayner (2014)</b> stopped 40 students from going back to words they had passed. The students understood the sentences less well, and not only the difficult sentences.</li>
      <li><b>Acklin and Papesh (2017)</b> compared a normal page with a word stream at 700 and at 1,000 words a minute. The normal page gave the better scores.</li>
      <li><b>Brysbaert (2019)</b> combined 190 studies with 18,573 readers. Adults who read non-fiction silently, to understand it, read 238 words a minute on average. Most are between 175 and 300.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. Three research groups, in San Diego, Arizona and Paris, used three different methods and all found less understanding with a fast word stream. We did not find a study in which a fast stream matched a normal page on longer texts.</span></div>
      <div class="status-row"><b>Challenged</b><span>The trade between speed and understanding has not been challenged. What failed is the claim of the speed-reading courses and apps, that you can read two or three times faster and lose nothing. One study is reported to have found that the stream hurt memory for what was stated and did not hurt answers that needed reasoning. We saw that study only in a summary.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up: when you read much faster than your normal speed, you understand less, and you lose the details first.</span></div>
    </div></section>
  <section><h2>What about people who are trained speed readers?</h2>
    <p>An older study followed the eyes of trained speed readers. They looked at a few words here and there, the same way as untrained people who were told to skim. They answered general questions well when the text was easy, and they did badly on details. We know this study only from summaries, so treat it as a pointer.</p></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., and Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? <em>Psychological Science in the Public Interest, 17</em>, 4–34. Abstract only, and the summary by the Association for Psychological Science.</li>
      <li>Schotter, E. R., Tran, R., and Rayner, K. (2014). Don't believe what you read (only once). <em>Psychological Science, 25</em>, 1218–1226. Abstract only, and the university's press release. "About one time in ten" is from the press release (10 to 15 percent).</li>
      <li>Acklin, D., and Papesh, M. H. (2017). Modern speed-reading apps do not foster reading comprehension. <em>American Journal of Psychology, 130</em>, 183–199. Abstract only.</li>
      <li>Benedetto, S., and others (2015), <em>Computers in Human Behavior, 45</em>, and Di Nocera and others (2018). Seen only in summaries.</li>
      <li>Brysbaert, M. (2019). How many words do we read per minute? <em>Journal of Memory and Language, 109</em>, 104047. Abstract only.</li>
      <li>Just, Carpenter and Masson (1982), on trained speed readers. Not opened. Known from a magazine article and from Rayner and others (2016).</li>
      <li>The two passages, the twelve questions and the speed of 600 words a minute are the lab's own.</li>
    </ul></section>`
};
