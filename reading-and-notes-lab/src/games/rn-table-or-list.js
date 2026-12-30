/* Reading and Notes Lab — game: Four cats, four planets.
   The same kind of facts laid out as a list under each item, or as a table with the items side by side
   (Kauffman & Kiewra 2010; Kiewra and others 1988 to 1999). The two sets of facts and the questions are the lab's own. */
const GAME = {
  id: 'rn-table-or-list',
  title: 'Four cats, four planets',
  kind: 'Study two pages, then answer questions',
  time: 'About 5 minutes',
  does: 'You study a page of facts about four big cats, and a page of facts about four planets, for 75 seconds each. Then you answer seven questions on each page from memory.',
  card: 'Study a page of facts about four big cats and a page about four planets, for 75 seconds each. Then answer seven questions on each from memory.',
  steps: [
    'A page of sixteen facts stays on the screen for 75 seconds. Study it the way you would study your own notes.',
    'A second page, on the other topic, stays for 75 seconds.',
    'You answer seven questions on each page from memory.'
  ],
  STUDY: 75,
  css: `.facts-table{border-collapse:collapse;width:100%;font-size:15px;line-height:1.35;border:0;border-radius:0}
.facts-table th,.facts-table td{border:1px solid var(--hairline-2);padding:8px 6px;text-align:left;vertical-align:top;background:var(--ground);font-size:15px;line-height:1.35;letter-spacing:0;white-space:normal;color:var(--ink)}
.facts-table tr:last-child > td{border-bottom:1px solid var(--hairline-2)}
.facts-table thead th{font-weight:650;background:var(--surface-2)}
.facts-table tbody th{font-weight:550;color:var(--ink-2);background:var(--surface)}
.facts-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px 24px}
.facts-list h4{margin:0 0 2px;font-size:16px;font-weight:650}
.facts-list ul{margin:0;padding-left:18px;font-size:15px;line-height:1.45}
@media (max-width:520px){.facts-table th,.facts-table td{font-size:13px;padding:6px 4px}}`,
  S: {
    cats: {
      name: 'Four big cats', items: ['Tiger', 'Lion', 'Leopard', 'Cheetah'],
      rows: [
        ['Coat', ['Stripes', 'Plain', 'Spots in rings', 'Solid spots']],
        ['Heaviest males', ['300 kg', '250 kg', '90 kg', '70 kg']],
        ['Lives in', ['Asia only', 'Africa and India', 'Africa and Asia', 'Mostly Africa']],
        ['Sound', ['Roars', 'Roars', 'Roars', 'Purrs, cannot roar']]
      ],
      fact: [
        { id: 'cf1', q: 'What is the coat of the leopard like?', options: ['Spots in rings', 'Solid spots', 'Stripes', 'Plain'], right: 0 },
        { id: 'cf2', q: 'About how heavy can the heaviest male lions be?', options: ['250 kg', '300 kg', '90 kg', '70 kg'], right: 0 },
        { id: 'cf3', q: 'Where does the tiger live?', options: ['Asia only', 'Africa and Asia', 'Mostly Africa', 'Africa and India'], right: 0 }
      ],
      rel: [
        { id: 'cr1', q: 'Which of the four cats is the lightest?', options: ['Cheetah', 'Leopard', 'Lion', 'Tiger'], right: 0 },
        { id: 'cr2', q: 'Which two cats have spots?', options: ['Leopard and cheetah', 'Tiger and leopard', 'Lion and cheetah', 'Tiger and cheetah'], right: 0 },
        { id: 'cr3', q: 'Which is the only one of the four that cannot roar?', options: ['Cheetah', 'Leopard', 'Lion', 'Tiger'], right: 0 },
        { id: 'cr4', q: 'Which two cats are the heaviest?', options: ['Tiger and lion', 'Lion and leopard', 'Tiger and leopard', 'Lion and cheetah'], right: 0 }
      ]
    },
    planets: {
      name: 'Four planets', items: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      rows: [
        ['Made of', ['Rock', 'Rock', 'Gas', 'Gas']],
        ['Width', ['Same as Earth', 'Half of Earth', '11 Earths', '9 Earths']],
        ['One year', ['225 days', '687 days', '12 years', '29 years']],
        ['One spin', ['243 days', '25 hours', '10 hours', '11 hours']]
      ],
      fact: [
        { id: 'pf1', q: 'How long does Mars take to go once around the Sun?', options: ['687 days', '225 days', '12 years', '29 years'], right: 0 },
        { id: 'pf2', q: 'How wide is Saturn?', options: ['9 Earths', '11 Earths', 'Half of Earth', 'Same as Earth'], right: 0 },
        { id: 'pf3', q: 'How long does Jupiter take to spin around once?', options: ['10 hours', '11 hours', '25 hours', '243 days'], right: 0 }
      ],
      rel: [
        { id: 'pr1', q: 'On which planet does one spin take longer than one year?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], right: 0 },
        { id: 'pr2', q: 'Which two planets spin around in less than half an Earth day?', options: ['Jupiter and Saturn', 'Venus and Mars', 'Mars and Jupiter', 'Venus and Saturn'], right: 0 },
        { id: 'pr3', q: 'Which of the four planets is the widest?', options: ['Jupiter', 'Saturn', 'Venus', 'Mars'], right: 0 },
        { id: 'pr4', q: 'Compared with the two planets made of rock, the two planets made of gas take:', options: ['Much longer to go around the Sun', 'Much less time to go around the Sun', 'About the same time to go around the Sun', 'Longer to spin around once'], right: 0 }
      ]
    }
  },
  asTable(S) {
    return `<table class="facts-table"><thead><tr><th></th>${S.items.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${S.rows.map(r => `<tr><th>${r[0]}</th>${r[1].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  },
  asList(S) {
    return `<div class="facts-list">${S.items.map((x, i) => `<div><h4>${x}</h4><ul>${S.rows.map(r => `<li>${r[0]}: ${r[1][i]}</li>`).join('')}</ul></div>`).join('')}</div>`;
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two pages of facts, 75 seconds each', body: `<p>One page is about four big cats. The other is about four planets. Each page has sixteen facts.</p><p>Study each page for ${this.STUDY} seconds, the way you would study your own notes before a test. Then you will answer questions on both pages from memory.</p>`, btn: 'Show me the first page' });
    const order = shuffle(['cats', 'planets']), tabled = pick(order);
    for (let i = 0; i < 2; i++) {
      const k = order[i], S = this.S[k];
      g.status(`Page ${i + 1} of 2`); g.progress(i * 0.25);
      if (i) await g.say({ eyebrow: 'Page 2 of 2', title: 'Now the second page', body: `<p>You have ${this.STUDY} seconds again.</p>`, btn: 'Show me the second page' });
      await g.read({ eyebrow: `Page ${i + 1} of 2 · ${S.name}`, text: k === tabled ? this.asTable(S) : this.asList(S), secs: this.STUDY });
    }
    await g.say({ eyebrow: 'Now the questions', title: 'Seven questions on each page', body: '<p>Answer from memory. Some questions ask for one fact. Some ask you to compare the four.</p>', btn: 'Show me the first question' });
    const sc = {};
    for (let i = 0; i < 2; i++) {
      const k = order[i], S = this.S[k];
      g.status(`Questions · ${S.name}`);
      const r = await g.questions(shuffle(S.fact.concat(S.rel)), { label: S.name + ' · question', progress: [0.5 + i * 0.25, 0.75 + i * 0.25] });
      const ok = id => r.find(x => x.id === id).right;
      sc[k] = { fact: S.fact.filter(q => ok(q.id)).length, rel: S.rel.filter(q => ok(q.id)).length };
    }
    const other = tabled === 'cats' ? 'planets' : 'cats';
    return { tablePage: tabled, compareTable: sc[tabled].rel, compareList: sc[other].rel, factsTable: sc[tabled].fact, factsList: sc[other].fact, tableCame: order[0] === tabled ? 'first' : 'second' };
  },
  verdict(d) {
    return { showed: d.compareTable > d.compareList, line: `On the questions that compare, you got ${d.compareTable} of 4 from the table and ${d.compareList} of 4 from the list.` };
  },
  result(d) {
    const pc = v => Math.round(v * 100) + '%', t = this.S[d.tablePage].name.toLowerCase(), l = this.S[d.tablePage === 'cats' ? 'planets' : 'cats'].name.toLowerCase();
    return `
    <div class="block"><h3>Questions that compare the four</h3>
      ${vsBars([
        { label: 'Studied as a table', you: d.compareTable / 4, pub: 18.39 / 20, max: 1, fmt: pc },
        { label: 'Studied as a list', you: d.compareList / 4, pub: 15.5 / 20, max: 1, fmt: pc }
      ], { pub: 'Kauffman and Kiewra (2010), 18 students in each group, of 20 questions' })}
    </div>
    <div class="block"><h3>Questions that ask for one fact</h3>
      ${vsBars([
        { label: 'Studied as a table', you: d.factsTable / 3, pub: 16.67 / 20, max: 1, fmt: pc },
        { label: 'Studied as a list', you: d.factsList / 3, pub: 15.5 / 20, max: 1, fmt: pc }
      ], { pub: 'The same study, of 20 questions' })}
      <div class="reading">
        <p>You saw the ${t} as a table, with the four side by side. You saw the ${l} as a list, with four facts under each name. The table came ${d.tableCame}. Both pages had the same number of facts, in the same words.</p>
        <p>In a list, the weight of the tiger and the weight of the cheetah are far apart on the page. To compare them, your eyes must jump and your memory must hold one number while you look for the other. In a table, they sit in one row. You can read across and see the pattern.</p>
        <p><strong>What this means for your notes.</strong> When a chapter describes several things of the same kind, don't leave your notes as one list under each name. Make a table. Put the things across the top and the questions down the side. Do it for the four types of chemical bond, the sorting algorithms, or the layers of a network. Then test yourself by reading across a row.</p>
        <p>Your two pages were on different topics, and you may know one of them better. So one result from one person can go either way. In the study, the result is the average of a group.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You studied sixteen facts about four big cats and sixteen facts about four planets. One page was a list, with the facts under each name. The other page was a table, with the four names across the top. Researchers call such a table a <b>matrix</b> (a fancy word for a grid of rows and columns). We wanted to see if the layout changes what you can answer, most of all on questions that compare.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Kauffman and Kiewra (2010)</b> gave 72 students a text and a lecture about six wild cats. Then each student studied one page for 15 minutes: the plain text, the text cut down to its facts, an outline, or a matrix. 18 students got each page.</li>
      <li>On 20 questions that compare two cats, the matrix group got 18.39 right and the outline group 15.50. On 10 questions about a pattern across all six cats, it was 9.11 against 7.67. On 20 questions about single facts, it was 16.67 against 15.50.</li>
      <li>One week later the matrix group was still ahead: 8.22 against 7.67 on the pattern questions, and 13.56 against 11.61 on the facts.</li>
      <li>In a second experiment with 53 students, a matrix with the cats in a sensible order beat a matrix with the cats in a chance order (14.36 against 11.48 facts). So the table works because of what it puts next to what.</li>
      <li>Older studies by the same group found the same. In Kiewra and others (1988), 44 students recalled more from matrix and outline notes than from ordinary notes, and the matrix was best for using the ideas in a new place.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, in at least six papers from 1988 to 2012. But almost all of them come from Kenneth Kiewra and people who worked with him, with similar material. We found no test by a group that has no link to them.</span></div>
      <div class="status-row"><b>Challenged</b><span>In every study the table was made by the researcher and given to the students. The authors say that nobody has yet shown that students can build good tables by themselves. In Kiewra and others (1995), students who took their own notes in an outline wrote down more than students who took them in a matrix.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds in part. A good table that you study beats a list for questions that compare. That you should take your notes as a table during the lecture is not shown. Make the table afterwards, when you go over your notes.</span></div>
    </div></section>
  <section><h2>Other ways of laying out notes, and what is known</h2>
    <ul>
      <li><b>Cornell notes</b> (a page with a narrow column for cues and a box for a summary). We found no good experiment that shows this layout beats other notes. The few comparisons found no difference.</li>
      <li><b>Mind maps.</b> The evidence is weak and the studies disagree.</li>
      <li><b>Concept maps</b> (boxes joined by labelled arrows). They help compared with reading or listening. Compared with writing an outline or a summary, the gain is small.</li>
      <li><b>Colour coding your notes, sketch notes, and the Zettelkasten or "second brain" systems.</b> We found no controlled experiments at all.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Kauffman, D. F., and Kiewra, K. A. (2010). What makes a matrix so effective? An empirical test of the relative benefits of signaling, extraction, and localization. <em>Instructional Science, 38</em>, 679–705. Read in full. The shares in the charts (92% and 78%, 83% and 78%) are our own division of its group averages by 20.</li>
      <li>Kiewra, K. A., DuBois, N. F., Christian, D., and McShane, A. (1988). <em>Journal of Educational Psychology, 80</em>, 595–597. Abstract only.</li>
      <li>Kiewra, K. A., Benton, S. L., Kim, S.-I., Risch, N., and Christensen, M. (1995). <em>Contemporary Educational Psychology, 20</em>, 172–187. Abstract only.</li>
      <li>Robinson, D. H., and Kiewra, K. A. (1995). <em>Journal of Educational Psychology, 87</em>, 455–467. Abstract only.</li>
      <li>Cornell notes, mind maps, concept maps and the systems with no experiments: see the page "The research" of this lab for what was searched and read.</li>
      <li>The two sets of facts, the fourteen questions and the 75 seconds are the lab's own. The figures for the cats and the planets are rounded. The heaviest males are the top of the usual range for each cat, the lions of India live in one forest in Gujarat, and "Width" compares each planet with the Earth.</li>
    </ul></section>`
};
