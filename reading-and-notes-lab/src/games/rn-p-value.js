/* Reading and Notes Lab — game: What does this result tell you?
   Eight statements about a result with p = 0.01, four false and four true
   (Lyu, Xu, Zhao, Zuo & Hu 2020; Badenes-Ribera et al. 2016). The statements and the example are the lab's own. */
const GAME = {
  id: 'rn-p-value',
  title: 'What does this result tell you?',
  kind: 'Eight statements, true or false',
  time: 'About 4 minutes',
  does: 'Almost every research paper with numbers has a "p-value" in it. We explain in one card what it is. Then you read eight statements about one result and say if each one is true or false.',
  card: 'Almost every research paper with numbers has a "p-value" in it. Read what it is, and then say if eight statements about one result are true or false.',
  steps: [
    'You read one card that explains what a p-value is, with an example.',
    'You see a result from a study: p = 0.01.',
    'You read eight statements about that result, one at a time, and mark each one true or false. After each answer you see why.'
  ],
  ITEMS: [
    { id: 'null1', v: false, s: 'There is a 1% chance that the new way of teaching makes no difference.',
      why: 'This is the most common mistake. The p-value is worked out by <b>assuming</b> that the new way makes no difference. It tells you how often a gap this big would turn up under that assumption. It cannot also tell you the chance that the assumption is true.' },
    { id: 'works99', v: false, s: 'There is a 99% chance that the new way of teaching really works.',
      why: 'This is the same mistake from the other side. The chance that the new way works depends on other things too, such as how likely it was to work before anyone ran the study. The p-value alone does not give you that chance.' },
    { id: 'again', v: false, s: 'If the study is done again in the same way, there is a 99% chance that it will find a real gap again.',
      why: 'The p-value says nothing about the next study. Many results with a small p-value were not found again when other researchers repeated the study.' },
    { id: 'large', v: false, s: 'A p-value of 0.01 shows that the gap between the two ways of teaching is large.',
      why: 'A small p-value does not mean a large gap. With thousands of students, a gap of half a mark can give p = 0.01. To know how large the gap is, look at the gap itself: here, 5 marks.' },
    { id: 'def', v: true, s: 'If the new way made no difference at all, a gap of 5 marks or more would turn up in about 1 of 100 studies like this one.',
      why: 'This is what the p-value means. It is a statement about the data, on the assumption that there is no real difference.' },
    { id: 'assume', v: true, s: 'The p-value was worked out by assuming that the new way of teaching makes no difference.',
      why: 'Yes. Every p-value starts from an assumption, which is usually "there is no difference". The fancy name for this assumption is the null hypothesis.' },
    { id: 'bign', v: true, s: 'A very small gap can also give p = 0.01, if the study has a very large number of students.',
      why: 'Yes. The more students a study has, the smaller the gap that it can tell apart from chance. So always read the size of the gap and the number of people next to the p-value.' },
    { id: 'alone', v: true, s: 'From the p-value alone, you cannot work out the chance that the new way of teaching works.',
      why: 'Yes. For that chance you would also need to know how likely the idea was before the study. The p-value does not contain this.' }
  ],
  async play(g) {
    await g.say({ eyebrow: 'First, what a p-value is', title: 'A p-value answers one narrow question', body: `<p>Suppose you toss a coin 10 times and get 9 heads. Is the coin unfair? You can't be sure. A fair coin can also give 9 heads. But it would be rare.</p><p>So you ask: <b>"If the coin were fair, how often would I get a result this extreme, or more extreme?"</b> The answer for 9 or 10 heads is about 1 time in 100. That number, 0.01, is the p-value.</p><p>Researchers do the same with their data. They assume that nothing is going on, and they work out how often their result would turn up under that assumption. A small p-value means: "This would be rare if nothing were going on."</p>`, btn: 'Show me the result' });
    await g.say({ eyebrow: 'The result', title: 'Two ways of teaching, and p = 0.01', body: `<p>A researcher teaches one group of students in the usual way and another group in a new way. In the final test, the group taught in the new way scores <b>5 marks higher</b> on average.</p><p>She works out the p-value for this gap. It is <b>p = 0.01</b>.</p><p>You will now read eight statements about this result. Some are true and some are false.</p>`, btn: 'Show me the first statement' });
    const order = shuffle(this.ITEMS), out = [];
    for (let i = 0; i < order.length; i++) {
      const it = order[i]; g.status(`Statement ${i + 1} of ${order.length}`); g.progress(i / order.length);
      g.expectIndex = it.v ? 0 : 1;
      const r = await g.choose({ eyebrow: `Statement ${i + 1} of ${order.length} · a gap of 5 marks, p = 0.01`, title: '"' + it.s + '"', options: [{ label: 'True', value: true }, { label: 'False', value: false }], row: true });
      g.expectIndex = null;
      const ok = r.value === it.v;
      await g.say({ eyebrow: ok ? 'You were right' : 'That is not right', title: `The statement is ${it.v ? 'true' : 'false'}.`, body: `<p>"${it.s}"</p><p>${it.why}</p>`, btn: i < order.length - 1 ? 'Next statement' : 'See my result sheet' });
      out.push({ item: it.id, said: r.value ? 'true' : 'false', right: ok });
    }
    const falseItems = out.filter(a => !this.ITEMS.find(x => x.id === a.item).v), trueItems = out.filter(a => this.ITEMS.find(x => x.id === a.item).v);
    return { score: out.filter(a => a.right).length, falseAccepted: falseItems.filter(a => !a.right).length, trueRejected: trueItems.filter(a => !a.right).length, answers: out };
  },
  verdict(d) {
    return { showed: null, tag: 'Your answers on eight statements', line: `You marked ${d.score} of the 8 statements correctly. You accepted ${d.falseAccepted} of the 4 false statements as true.` };
  },
  result(d) {
    const rows = this.ITEMS.map(it => { const a = d.answers.find(x => x.item === it.id); if (!a) return ''; return `<tr><td>${it.s}</td><td>${it.v ? 'True' : 'False'}</td><td>${a.said === 'true' ? 'True' : 'False'}</td><td>${a.right ? 'Right' : 'Not right'}</td></tr>`; }).join('');
    return `
    <div class="block"><h3>The eight statements</h3>
      <div class="table-wrap"><table><tr><th>The statement</th><th>It is</th><th>You said</th><th></th></tr>${rows}</table></div>
    </div>
    <div class="block"><h3>How researchers and students did on such statements</h3>
      ${pubBars([{ label: 'Made at least one mistake', pub: 89, max: 100, fmt: v => v + '%' }], 'Lyu and others (2020): 1,479 researchers and students in China, four statements')}
      <div class="reading">
        <p>${d.falseAccepted === 0 ? 'You accepted none of the four false statements.' : `You accepted ${d.falseAccepted} of the four false statements.`} ${d.trueRejected ? `You also marked ${d.trueRejected} of the four true statements as false.` : ''} Our list is not the same as the list in the study. The study had four statements and ours has eight, so the two results are not the same test. We show the 89% so that you know how common these mistakes are among people who use p-values in their work.</p>
        <p>In that study, people with a higher degree made as many mistakes as people with a lower one. And they were confident: on average they rated their confidence above 3.8 out of 5.</p>
        <p>All four false statements turn the p-value into something it is not. The p-value is "how rare is this data, if nothing is going on?" The false statements read it as "how likely is it that nothing is going on?" These two are different questions. Here is an example. Almost every person who wins the lottery bought a ticket. That does not mean that almost every person who buys a ticket wins.</p>
        <p><strong>What this means for your reading.</strong> When you see "p = 0.01" or "p &lt; 0.05" in a paper, say this sentence to yourself: "If there were no real effect, data like this would be rare." Then look for three more things, because the p-value does not give them to you: how big the difference is, how many people took part, and whether anyone has repeated the study.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You read one result, a gap of 5 marks with p = 0.01, and eight statements about it. Four of the statements are well-known wrong readings of a p-value. Four are correct. We wanted to see which of the wrong readings look right to you.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Lyu, Xu, Zhao, Zuo and Hu (2020)</b> gave four true-or-false statements about a p-value to 1,479 researchers and students in China. 89% of them made at least one mistake. The share of mistakes did not differ between people with lower and higher degrees. Their average confidence in their answers was above 3.8 out of 5.</li>
      <li><b>Badenes-Ribera and others (2016)</b> gave eight false statements to 164 university psychologists in Italy and Chile. On the statement about repeating the study, 87.8% of them correctly said it was false. The paper reports that in Spain 65.3% got that statement right, and in an earlier German sample 51%. So the size of the problem changes a lot from one group to another.</li>
      <li>The same kind of survey has been run in at least five countries over thirty years, with the same kind of result. The statements that confuse "how rare is the data" with "how likely is the idea" are the ones that people get wrong most often.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. The survey has been repeated in the United Kingdom, Germany, Spain, Italy and Chile, and China.</span></div>
      <div class="status-row"><b>Challenged</b><span>The exact percentage is not a stable number. It depends on the statements and on who is asked. Most versions of the survey use only false statements, so a person who marks everything "true" looks very bad, and the count of "at least one mistake" goes up. That is why our list has four true statements too.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up. Wrong readings of the p-value are common, also among trained researchers. Don't trust any single percentage for how common.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Lyu, X.-K., Xu, Y., Zhao, X.-F., Zuo, X.-N., and Hu, C.-P. (2020). <em>Journal of Pacific Rim Psychology, 14</em>, e6. Read in full.</li>
      <li>Badenes-Ribera, L., Frias-Navarro, D., Iotti, B., Bonilla-Campos, A., and Longobardi, C. (2016). <em>Frontiers in Psychology, 7</em>, 1247. Read in full. We give only the numbers that we saw in a sentence of the paper.</li>
      <li>Haller, H., and Krauss, S. (2002). <em>Methods of Psychological Research Online, 7</em>(1), 1–20. Abstract only, and it gave no numbers. Oakes (1986) was not opened. We print no percentages from these two.</li>
      <li>The example of the two ways of teaching, the coin example and all eight statements are the lab's own. The coin figure is our own sum: the chance of 9 or 10 heads in 10 tosses of a fair coin is 11 in 1,024, which is about 0.01.</li>
    </ul></section>`
};
