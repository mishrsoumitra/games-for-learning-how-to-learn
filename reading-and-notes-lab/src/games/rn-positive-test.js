/* Reading and Notes Lab — game: Two test results.
   The same kind of problem once in percentages and once as counts of people
   (McDowell & Jacobs 2017 meta-analysis; Weber, Binder & Krauss 2018). The two stories are the lab's own. */
const GAME = {
  id: 'rn-positive-test',
  title: 'Two test results',
  kind: 'Two problems with numbers',
  time: 'About 4 minutes',
  needs: 'Pen and paper, if you like',
  does: 'You read two short stories about a test that is not perfect. In each story you work out one number and type it in. You may use pen and paper.',
  card: 'Two short stories about a test that is not perfect. In each one you work out one number and type it in.',
  steps: [
    'You read a short story with three numbers in it.',
    'You answer one question with a number from 0 to 100. Take the time you need. You may use pen and paper, or a calculator.',
    'Then you do the same for a second story.'
  ],
  STORIES: {
    clinic: {
      name: 'The blood test',
      pct: '<p>A clinic tests people for a disease.</p><ul><li><b>1%</b> of the people who come to the clinic have the disease.</li><li>If a person has the disease, the test is positive in <b>80%</b> of cases.</li><li>If a person does not have the disease, the test is still positive in <b>10%</b> of cases.</li></ul>',
      freq: '<p>A clinic tests people for a disease.</p><ul><li><b>10 of every 1,000</b> people who come to the clinic have the disease.</li><li>Of these 10 people with the disease, <b>8</b> get a positive test.</li><li>Of the 990 people without the disease, <b>99</b> also get a positive test.</li></ul>',
      q: 'Think of 100 people whose test is positive. How many of them have the disease?',
      unit: 'of 100', answer: 7.5, hit: 8, alarm: 99, has: 10, hasnot: 990, thing: 'have the disease', flagged: 'get a positive test', wrong80: 80
    },
    copy: {
      name: 'The copying checker',
      pct: '<p>A college runs every assignment through software that looks for copied work.</p><ul><li><b>2%</b> of the assignments are copied.</li><li>If an assignment is copied, the software flags it in <b>90%</b> of cases.</li><li>If an assignment is not copied, the software still flags it in <b>5%</b> of cases.</li></ul>',
      freq: '<p>A college runs every assignment through software that looks for copied work.</p><ul><li><b>20 of every 1,000</b> assignments are copied.</li><li>Of these 20 copied assignments, the software flags <b>18</b>.</li><li>Of the 980 assignments that are not copied, the software also flags <b>49</b>.</li></ul>',
      q: 'Think of 100 assignments that the software has flagged. How many of them are copied?',
      unit: 'of 100', answer: 26.9, hit: 18, alarm: 49, has: 20, hasnot: 980, thing: 'are copied', flagged: 'are flagged', wrong80: 90
    }
  },
  TOL: 3,
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two stories, one number each', body: '<p>Each story is about a test that makes some mistakes. Read the three numbers carefully and then answer the question with a number from 0 to 100.</p><p>There is no time limit. You may use pen and paper, or a calculator. If you can\'t work it out, give your best guess.</p>', btn: 'Show me the first story' });
    const order = shuffle(['clinic', 'copy']), formats = shuffle(['pct', 'freq']), out = {};
    for (let i = 0; i < 2; i++) {
      const k = order[i], st = this.STORIES[k], fm = formats[i];
      g.status(`Story ${i + 1} of 2`); g.progress(i / 2);
      g.expectNumber = Math.round(st.answer);
      const t0 = now();
      const v = await g.number({ eyebrow: `Story ${i + 1} of 2 · ${st.name}`, title: st.q, body: st[fm], unit: st.unit, min: 0, max: 100, note: 'Type a number from 0 to 100.' });
      out[fm] = { story: k, said: v, truth: st.answer, right: Math.abs(v - st.answer) <= this.TOL, secs: round((now() - t0) / 1000, 0), position: i + 1 };
    }
    g.expectNumber = null;
    const p = out.pct, f = out.freq;
    return { percentStory: p.story, percentSaid: p.said, percentTruth: p.truth, percentRight: p.right ? 'yes' : 'no', percentSecs: p.secs, countsStory: f.story, countsSaid: f.said, countsTruth: f.truth, countsRight: f.right ? 'yes' : 'no', countsSecs: f.secs, percentCame: p.position === 1 ? 'first' : 'second' };
  },
  verdict(d) {
    const ep = Math.abs(d.percentSaid - d.percentTruth), ef = Math.abs(d.countsSaid - d.countsTruth);
    const line = `With percentages you said ${d.percentSaid} and the answer is ${d.percentTruth}. With counts you said ${d.countsSaid} and the answer is ${d.countsTruth}.`;
    if (d.percentRight === 'yes' && d.countsRight === 'yes') return { showed: null, tag: 'You solved both stories', line };
    return { showed: ef < ep ? true : ef > ep ? false : null, tag: 'You were equally far off in both stories', line };
  },
  result(d) {
    const P = this.STORIES[d.percentStory], F = this.STORIES[d.countsStory], pc = v => v + '%';
    const work = s => `<p><b>${s.name}.</b> Take 1,000 cases. ${s.has} of them ${s.thing}, and ${s.hit} of those ${s.flagged}. The other ${s.hasnot} do not, and ${s.alarm} of those also ${s.flagged}. So ${s.hit} + ${s.alarm} = ${s.hit + s.alarm} cases ${s.flagged}, and only ${s.hit} of them ${s.thing}. ${s.hit} out of ${s.hit + s.alarm} is ${s.answer} in 100.</p>`;
    return `
    <div class="block"><h3>Your two answers</h3>
      <div>
        <div class="status-row"><b>As percentages: ${d.percentRight === 'yes' ? 'right' : 'not right'}</b><span>${P.name}. You said ${d.percentSaid} of 100. The exact answer is ${d.percentTruth} of 100. You took ${d.percentSecs} seconds.</span></div>
        <div class="status-row"><b>As counts: ${d.countsRight === 'yes' ? 'right' : 'not right'}</b><span>${F.name}. You said ${d.countsSaid} of 100. The exact answer is ${d.countsTruth} of 100. You took ${d.countsSecs} seconds.</span></div>
      </div>
      <p class="muted" style="font-size:14px">We counted an answer as right when it was within ${this.TOL} of the exact answer. The story with percentages came ${d.percentCame}.</p>
    </div>
    <div class="block"><h3>How many people get such problems right, in the studies</h3>
      ${pubBars([
        { label: 'Percentages, summary of 35 articles', pub: 4, max: 100, fmt: pc },
        { label: 'Counts, summary of 35 articles', pub: 24, max: 100, fmt: pc },
        { label: 'Percentages, 180 university students', pub: 20, max: 100, fmt: pc },
        { label: 'Counts, 180 university students', pub: 36, max: 100, fmt: pc }
      ], 'Share of people with the correct answer')}
      <div class="reading">
        <p>Both stories have the same shape. A few cases have the thing you are looking for. The test catches most of them. But the test also raises a false alarm for some of the many cases that don't have it. Because those cases are so many, the false alarms are more than the true hits.</p>
        <p>The most common wrong answer is the middle number in the story, such as ${P.wrong80}. That number answers a different question: "Of those who ${P.thing}, how many ${P.flagged}?" You were asked the reverse: "Of those who ${P.flagged}, how many ${P.thing}?"</p>
        ${work(P)}${work(F)}
        <p>Counts help because the work is already half done. You only add two numbers and divide. But look at the grey bars: with counts, most people still get it wrong. The format helps. It does not solve the problem for you.</p>
        <p><strong>What this means for your reading.</strong> When a paper or a news story gives you percentages about a test, a filter or a detector, turn them into people. Write "Take 1,000 people" at the top of a page. Work out how many have the thing and how many of them the test catches. Work out how many don't have it and how many of them the test flags by mistake. Then compare the two groups of flagged people. It takes one minute, and it protects you from the mistake that most readers make.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You solved the same kind of problem twice. Once the numbers were percentages. Once they were counts of people or of assignments, such as "10 of every 1,000". We wanted to see if the counts made the problem easier for you.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>McDowell and Jacobs (2017)</b> combined 35 articles with 226 results. As Weber, Binder and Krauss report it, about 4% of people solve such a problem when it is given in percentages, and about 24% when it is given as counts. A short layout and a picture of the groups helped in both formats.</li>
      <li><b>Weber, Binder and Krauss (2018)</b> gave 180 students of one German university one problem in each format. 20% solved the problem with percentages and 36% solved the one with counts. Almost half of the students (49%) turned the counts back into percentages before they calculated, and then many of them went wrong.</li>
      <li>The first well-known study was by Gigerenzer and Hoffrage in 1995. We did not open it, so we give no numbers from it.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, many times. 35 articles over 20 years point the same way. It is one of the most repeated results in the study of judgement.</span></div>
      <div class="status-row"><b>Challenged</b><span>Nobody disputes that counts help. Researchers disagree about why. One side says the mind is built to count cases. The other says counts only make it easier to see which group sits inside which. The size of the gain also changes a lot with the wording, the marking and the people tested.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up. Counts help. But about three people in four still get the problem wrong with counts, so you have to do the working yourself.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>McDowell, M., and Jacobs, P. (2017). <em>Psychological Bulletin, 143</em>(12), 1273–1312. Abstract only. The abstract gives no percentages. The 4% and the 24% are as reported in Weber and others (2018).</li>
      <li>Weber, P., Binder, K., and Krauss, S. (2018). <em>Frontiers in Psychology, 9</em>, 1833. Read in full.</li>
      <li>Gigerenzer, G., and Hoffrage, U. (1995). <em>Psychological Review</em>. Not opened.</li>
      <li>The two stories, their numbers and the rule that an answer within 3 of the exact answer counts as right are the lab's own. You saw both formats, one after the other, and the studies say that seeing one format can change how you do the other. So your own two answers are a small sample.</li>
    </ul></section>`
};
