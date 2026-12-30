/* Reading and Notes Lab — game: How likely is this value?
   A bar shows an average. A marked value lies inside the bar or the same distance above its top
   (Newman & Scholl 2012, Experiment 5). The charts are the lab's own. */
const GAME = {
  id: 'rn-inside-the-bar',
  title: 'How likely is this value?',
  kind: 'Eight small charts to judge',
  time: 'About 2 minutes',
  does: 'You look at eight small charts, one at a time. Each chart shows the average of a group as one bar, and one marked value. You say how likely it is that one member of the group has that value.',
  card: 'Eight small charts, one at a time. Each shows the average of a group and one marked value. Say how likely that value is.',
  steps: [
    'You see a bar. The top of the bar is the average of a group.',
    'A dot marks one value. You say how likely it is that one member of the group has that value, from 1 to 9.',
    'Go with what you see. Don\'t spend long on any chart.'
  ],
  GROUPS: [
    { t: 'Marks in a physics test, out of 100', who: 'one student in this class', mean: 60, d: 8, u: '' },
    { t: 'Minutes that students take to reach college', who: 'one student in this college', mean: 40, d: 6, u: '' },
    { t: 'Runs scored by a batter in each match of a season', who: 'one match of this batter', mean: 50, d: 10, u: '' },
    { t: 'Hours that a phone battery lasts, in a test of 200 phones', who: 'one phone in this test', mean: 70, d: 7, u: '' }
  ],
  css: `.ib-chart{max-width:360px;width:100%}
.ib-chart svg{width:100%;height:auto;display:block}
.ib-chart h4{margin:0 0 6px;font-size:15px;line-height:1.3;font-weight:550;color:var(--ink)}`,
  chart(gr, value) {
    const W = 300, H = 220, L = 40, R = 10, T = 12, B = 30, Y = v => H - B - v / 100 * (H - T - B), bw = 90, x = L + (W - L - R - bw) / 2, cx = x + bw / 2;
    let s = `<div class="ib-chart"><h4>${gr.t}</h4><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(gr.t)}. The bar shows an average of ${gr.mean}. A dot marks the value ${value}.">`;
    [0, 25, 50, 75, 100].forEach(v => { s += `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="${v ? 'var(--hairline)' : 'var(--hairline-2)'}"/><text x="${L - 6}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`; });
    s += `<rect x="${x}" y="${Y(gr.mean).toFixed(1)}" width="${bw}" height="${(Y(0) - Y(gr.mean)).toFixed(1)}" rx="2" fill="var(--accent)" opacity=".55"/>`;
    s += `<text x="${x + bw + 8}" y="${(Y(gr.mean) + 4).toFixed(1)}" font-size="11" fill="var(--ink-2)">average ${gr.mean}</text>`;
    s += `<circle cx="${cx}" cy="${Y(value).toFixed(1)}" r="6" fill="var(--ink)" stroke="var(--ground)" stroke-width="2"/><text x="${cx - 12}" y="${(Y(value) + 4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="600" fill="var(--ink)">${value}</text>`;
    s += `<text x="${cx}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="var(--ink-2)">The group</text>`;
    return s + '</svg></div>';
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Eight charts, one judgement each', body: '<p>Each chart has one bar. The top of the bar is the <b>average</b> of a group, such as the average mark of a class.</p><p>A dot marks one value. Say <b>how likely it is that one member of the group has that value</b>. 1 means very unlikely. 9 means very likely.</p>', btn: 'Show me the first chart' });
    const trials = [];
    this.GROUPS.forEach((gr, i) => { ['inside', 'outside'].forEach(w => trials.push({ gi: i, where: w })); });
    let order = shuffle(trials);
    for (let k = 0; k < 40 && order.some((t, i) => i && order[i - 1].gi === t.gi); k++) order = shuffle(trials);
    const out = [];
    for (let i = 0; i < order.length; i++) {
      const t = order[i], gr = this.GROUPS[t.gi], value = t.where === 'inside' ? gr.mean - gr.d : gr.mean + gr.d;
      g.status(`Chart ${i + 1} of ${order.length}`); g.progress(i / order.length);
      const r = await g.rate({ eyebrow: `Chart ${i + 1} of ${order.length}`, body: this.chart(gr, value), title: `How likely is it that ${gr.who} has the value ${value}?`, lo: 1, hi: 9, loLabel: '1 = very unlikely', hiLabel: '9 = very likely' });
      out.push({ where: t.where, group: t.gi + 1, value, rating: r });
    }
    const m = w => round(avg(out.filter(x => x.where === w).map(x => x.rating)), 2);
    let same = 0, higherInside = 0;
    this.GROUPS.forEach((_, i) => { const a = out.find(x => x.group === i + 1 && x.where === 'inside').rating, b = out.find(x => x.group === i + 1 && x.where === 'outside').rating; if (a === b) same++; else if (a > b) higherInside++; });
    return { inside: m('inside'), outside: m('outside'), groupsRatedTheSame: same, groupsHigherInside: higherInside, trials: out };
  },
  verdict(d) {
    if (d.inside === d.outside) return { showed: null, tag: 'You rated the two kinds of value the same', line: `You gave values inside the bar and values above the bar the same average rating, ${d.inside} of 9.` };
    return { showed: d.inside > d.outside, line: `You rated values inside the bar ${d.inside} of 9, and values the same distance above the bar ${d.outside} of 9.` };
  },
  result(d) {
    const f = v => round(v, 2) + ' of 9';
    return `
    <div class="block"><h3>Your average rating of how likely the value is</h3>
      ${vsBars([
        { label: 'The dot was inside the bar', you: d.inside, pub: 7.07, max: 9, fmt: f },
        { label: 'The dot was above the bar', you: d.outside, pub: 6.35, max: 9, fmt: f }
      ], { pub: 'Newman and Scholl (2012), Experiment 5, 201 adults, each person rated both' })}
      <div class="reading">
        <p>Each group came twice. Once the dot was below the average, inside the coloured bar. Once it was the same distance above the average, in the white space. For example, with an average of 60, the dot was at 52 or at 68.</p>
        <p>${d.inside === d.outside ? 'You gave both kinds the same rating. That is the right answer, and it is what most people give.' : d.inside > d.outside ? 'You rated the values inside the bar as more likely.' : 'You rated the values above the bar as more likely, which is the opposite of the published result.'} You rated ${d.groupsRatedTheSame} of the 4 groups the same both times, and ${d.groupsHigherInside} of 4 higher when the dot was inside the bar.</p>
        <p>A bar that shows an average tells you one number only: where its top is. It does not tell you where the members of the group are. If the values are spread evenly around the average, then 52 and 68 are equally likely when the average is 60. The coloured area below the top is just ink. But it looks as if it holds the data.</p>
        <p>In the study, 73% of the people rated the two points as equally likely. The gap between the two grey bars comes from the other quarter of the people.</p>
        <p><strong>What this means for your reading.</strong> When a paper shows averages as bars, tell yourself: "The top of the bar is the average. About half of the values are above it." Then look for what shows the spread: the error bars, the dots for each person, or the range given in the text. If the paper shows none of these, you don't know how far the members are from the average.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You rated how likely a value is when it lies inside a bar that shows an average, and when it lies the same distance above the top of the bar. We wanted to see if a value looks more likely to you just because it is inside the coloured part.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Newman and Scholl (2012)</b> ran six studies. In the first, 76 students saw a bar and rated one value on a scale from 1 to 9. A value inside the bar was rated 5.05. A value the same distance outside was rated 3.00.</li>
      <li>In the fifth study, 201 adults each rated both kinds of value, as you did. The ratings were 7.07 inside against 6.35 outside for one pair of points, and 6.78 against 5.82 for another. But 73% of the people rated the two points as equally likely. So a minority of people carries the effect.</li>
      <li><b>Pentoney and Berger (2016)</b> found it again, and found that it went away when people saw only a line for the range and no bar.</li>
      <li><b>Kerns and Wilmer (2021)</b> found a related and bigger mistake. About one person in five read a bar of averages as if all the data stopped at the top of the bar.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. At least three separate groups found it, in psychology, in the teaching of statistics and in research on charts.</span></div>
      <div class="status-row"><b>Challenged</b><span>We found no study that failed to find it. Its size is modest. Most people answer correctly, and the average shifts because of about a quarter of them.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up. Many careful readers are not fooled, so your own result can easily be "the same", and that is the right answer.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Newman, G. E., and Scholl, B. J. (2012). <em>Psychonomic Bulletin and Review, 19</em>, 601–607. Read in full.</li>
      <li>Pentoney, C. S., and Berger, D. E. (2016). <em>The American Statistician, 70</em>(2), 215–220. Abstract only.</li>
      <li>Kerns, S. H., and Wilmer, J. B. (2021). <em>Journal of Vision, 21</em>(12), 17. Abstract only.</li>
      <li>Correll and Gleicher (2014), <em>IEEE Transactions on Visualization and Computer Graphics</em>, and Kang, Ji, Yun and Han (2021), <em>i-Perception</em>. Abstracts only. Okan and others (2018) was seen only in a summary.</li>
      <li>The four groups, the values and the charts are the lab's own. The grey bars are the first pair of points in Experiment 5 of the 2012 paper, which also used a scale from 1 to 9 but other charts.</li>
    </ul></section>`
};
