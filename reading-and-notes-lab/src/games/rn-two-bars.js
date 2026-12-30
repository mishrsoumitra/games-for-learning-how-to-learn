/* Reading and Notes Lab — game: How big is the difference?
   The same two numbers on a chart whose axis starts at zero and on a chart whose axis is cut
   (Yang, Vargas Restrepo, Stanley & Marsh 2021; Correll, Bertini & Franconeri 2020). The charts are the lab's own. */
const GAME = {
  id: 'rn-two-bars',
  title: 'How big is the difference?',
  kind: 'Eight small charts to judge',
  time: 'About 2 minutes',
  does: 'You look at eight small bar charts, one at a time. Each chart compares two things. For each chart you say how big the difference between the two is, on a scale from 1 to 7.',
  card: 'Eight small bar charts, one at a time. Each compares two things. Say how big the difference between the two is.',
  steps: [
    'You see a chart with two bars.',
    'You say how big the difference between the two bars is, from 1 (very small) to 7 (very big).',
    'Go with what you see. Don\'t spend long on any chart.'
  ],
  PAIRS: [[76, 79], [61, 64], [82, 86], [54, 58]],
  STORIES: [
    { t: 'Students who passed the maths exam', a: 'Section A', b: 'Section B', u: '%' },
    { t: 'Trains that arrived on time last month', a: 'Northern line', b: 'Western line', u: '%' },
    { t: 'Customers who said they were satisfied', a: 'Shop 1', b: 'Shop 2', u: '%' },
    { t: 'Seats filled on the evening flight', a: 'Monday', b: 'Friday', u: '%' },
    { t: 'Battery left at the end of the day', a: 'Phone K', b: 'Phone M', u: '%' },
    { t: 'Free throws that went in', a: 'Team Red', b: 'Team Blue', u: '%' },
    { t: 'Seeds that grew into plants', a: 'Old soil', b: 'New soil', u: '%' },
    { t: 'Homework handed in on time', a: 'January', b: 'February', u: '%' }
  ],
  css: `.tb-chart{max-width:420px;width:100%}
.tb-chart svg{width:100%;height:auto;display:block}
.tb-chart h4{margin:0 0 6px;font-size:15px;line-height:1.3;font-weight:550;color:var(--ink)}`,
  chart(st, a, b, lo, hi) {
    const W = 320, H = 210, L = 44, R = 10, T = 12, B = 34, Y = v => H - B - (v - lo) / (hi - lo) * (H - T - B);
    const step = hi - lo > 40 ? 25 : hi - lo > 12 ? 5 : 2, ticks = [];
    for (let v = Math.ceil(lo / step) * step; v <= hi + 0.001; v += step) ticks.push(v);
    if (ticks[0] !== lo) ticks.unshift(lo);
    let s = `<div class="tb-chart"><h4>${st.t}</h4><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(st.t)}: ${esc(st.a)} ${a}${st.u}, ${esc(st.b)} ${b}${st.u}. The axis runs from ${lo} to ${hi}.">`;
    ticks.forEach(v => { s += `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="${v === lo ? 'var(--hairline-2)' : 'var(--hairline)'}"/><text x="${L - 6}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--muted)">${v}${st.u}</text>`; });
    const bw = 70, x1 = L + 40, x2 = W - R - 40 - bw;
    s += `<rect x="${x1}" y="${Y(a).toFixed(1)}" width="${bw}" height="${(Y(lo) - Y(a)).toFixed(1)}" rx="2" fill="var(--accent)"/><rect x="${x2}" y="${Y(b).toFixed(1)}" width="${bw}" height="${(Y(lo) - Y(b)).toFixed(1)}" rx="2" fill="var(--accent)"/>`;
    s += `<text x="${x1 + bw / 2}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="var(--ink-2)">${st.a}</text><text x="${x2 + bw / 2}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="var(--ink-2)">${st.b}</text>`;
    return s + '</svg></div>';
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Eight charts, one judgement each', body: '<p>Each chart compares two things, such as two sections of a class or two shops.</p><p>Look at the chart and say <b>how big the difference between the two bars is</b>. 1 means a very small difference. 7 means a very big difference.</p>', btn: 'Show me the first chart' });
    const stories = shuffle(this.STORIES), trials = [];
    this.PAIRS.forEach((p, i) => { ['full', 'cut'].forEach(ax => trials.push({ pair: i, axis: ax })); });
    /* mix the order, but never show the same pair twice in a row */
    let order = shuffle(trials);
    for (let k = 0; k < 40 && order.some((t, i) => i && order[i - 1].pair === t.pair); k++) order = shuffle(trials);
    const out = [];
    for (let i = 0; i < order.length; i++) {
      const t = order[i], p = this.PAIRS[t.pair], flip = Math.random() < 0.5, a = flip ? p[1] : p[0], b = flip ? p[0] : p[1];
      const lo = t.axis === 'full' ? 0 : Math.min(a, b) - 2, hi = t.axis === 'full' ? 100 : Math.max(a, b) + 2;
      g.status(`Chart ${i + 1} of ${order.length}`); g.progress(i / order.length);
      const r = await g.rate({ eyebrow: `Chart ${i + 1} of ${order.length}`, body: this.chart(stories[i], a, b, lo, hi), title: 'How big is the difference between the two?', loLabel: '1 = very small', hiLabel: '7 = very big' });
      out.push({ axis: t.axis, pair: p.join(' and '), rating: r });
    }
    const m = ax => round(avg(out.filter(x => x.axis === ax).map(x => x.rating)), 2);
    return { fullAxis: m('full'), cutAxis: m('cut'), pairsRatedBiggerWhenCut: this.PAIRS.filter(p => { const k = p.join(' and '), f = out.find(x => x.pair === k && x.axis === 'full'), c = out.find(x => x.pair === k && x.axis === 'cut'); return c.rating > f.rating; }).length, trials: out };
  },
  verdict(d) {
    return { showed: d.cutAxis > d.fullAxis, line: `You rated the same differences ${d.cutAxis} of 7 when the axis was cut, and ${d.fullAxis} of 7 when the axis began at zero.` };
  },
  result(d) {
    const f = v => round(v, 1) + ' of 7', st = { t: 'Students who passed the maths exam', a: 'Section A', b: 'Section B', u: '%' };
    return `
    <div class="block"><h3>Your average rating of the difference</h3>
      ${vsBars([
        { label: 'Axis begins at zero', you: d.fullAxis, pub: null, max: 7, fmt: f },
        { label: 'Axis is cut', you: d.cutAxis, pub: null, max: 7, fmt: f }
      ], { pub: false })}
      <div class="reading">
        <p>You saw four pairs of numbers: 76 and 79, 61 and 64, 82 and 86, 54 and 58. Each pair came twice, with a different story. Once the axis began at zero. Once the axis began just below the smaller number. You rated ${d.pairsRatedBiggerWhenCut} of the 4 pairs as a bigger difference when the axis was cut.</p>
        <p>Here is one pair drawn both ways. The numbers are the same.</p>
      </div>
      <div style="display:flex;gap:16px;flex-wrap:wrap">${this.chart(st, 76, 79, 0, 100)}${this.chart(st, 76, 79, 74, 81)}</div>
      <div class="reading">
        <p>On the first chart the bars look almost equal. On the second chart one bar is more than twice as tall as the other. The eye compares the heights, and the heights depend on where the axis begins.</p>
        <p>We have no grey bars for this game, because the studies used other charts and other scales. What they report is how many people showed the effect: 83.5% of the participants across five studies (Yang and others, 2021).</p>
        <p><strong>What this means for your reading.</strong> When you meet a chart in a paper, a report or a news story, read the numbers on the axis before you look at the heights. Ask where the axis begins. Then say the difference to yourself in numbers: "76 against 79, so 3 points in 100."</p>
        <p>A cut axis is not always a trick. If a patient's temperature goes from 37 to 40 degrees, a chart that begins at zero would hide a dangerous change. The rule is to read the axis, and then decide for yourself whether the difference matters.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You judged the same four differences twice. Once the chart's axis began at zero, and once the bottom of the axis was cut off. We wanted to see if the cut axis made the same difference look bigger to you.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Yang, Vargas Restrepo, Stanley and Marsh (2021)</b> ran five studies with adults online and with PhD students. 83.5% of the participants judged a difference as bigger when the axis was cut. The effect stayed after people were warned about it. People who were good at reading graphs showed it as much as others. PhD students in the sciences and in the humanities both showed it.</li>
      <li><b>Correll, Bertini and Franconeri (2020)</b> ran three experiments with 40, 32 and 25 people. Each person rated how serious a change was, on charts whose axis began at 0%, 25% or 50% of the range. The more the axis was cut, the more serious the change looked. It made no difference if the chart used bars or lines. A break mark on the axis did not reliably help. In the third experiment people could read the exact values correctly, and the cut axis still changed how serious the change looked to them.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. Three separate groups of researchers found it, in 2015, 2020 and 2021, with different tasks.</span></div>
      <div class="status-row"><b>Challenged</b><span>We found no study that failed to find it. Correll and others challenge the usual advice, not the effect: an axis that begins at zero is not always right, because it can hide a change that matters.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up. A cut axis makes a difference look bigger, and knowing about it does not make the effect go away. So you have to read the numbers.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Yang, B. W., Vargas Restrepo, C., Stanley, M. L., and Marsh, E. J. (2021). <em>Journal of Applied Research in Memory and Cognition, 10</em>(2), 298–311. Abstract only. The 83.5% is from the abstract.</li>
      <li>Correll, M., Bertini, E., and Franconeri, S. (2020). <em>Proceedings of CHI 2020</em>. Read in full, as the authors' preprint.</li>
      <li>Pandey, A. V., Rall, K., Satterthwaite, M. L., Nov, O., and Bertini, E. (2015). <em>Proceedings of CHI 2015</em>, 1469–1478. Seen only in a summary.</li>
      <li>The eight stories, the four pairs of numbers and the scale from 1 to 7 are the lab's own. So your two averages cannot be set next to a published average.</li>
    </ul></section>`
};
