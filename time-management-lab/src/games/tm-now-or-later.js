/* Time Management Lab — game: Now, or more later?
   Delay discounting (Ruggeri and others 2022, 61 countries) and present bias (Imai, Rutter & Camerer 2021;
   Augenblick, Niederle & Sprenger 2015). */
const GAME = {
  id: 'tm-now-or-later',
  title: 'Now, or more later?',
  kind: 'Eleven choices',
  time: 'About 2 minutes',
  does: 'Would you take ₹5,000 today, or ₹5,500 after a year? Make eleven choices like this one. There is no right answer. Then see what your choices say, next to 13,629 people in 61 countries.',
  card: 'Would you take ₹5,000 today, or ₹5,500 after a year? Make eleven choices like this, and see yours next to 13,629 people in 61 countries.',
  steps: [
    'You choose between an amount of money now and a bigger amount later.',
    'Imagine that the money is real and that you are sure to get it. Choose what you would really do.',
    'Some choices are about money you get. Some are about money you have to pay.'
  ],
  rs: v => '₹' + v.toLocaleString('en-IN'),
  /* a ladder of three choices. base now against base*f later; returns the smallest multiplier accepted, as a bracket */
  async ladder(g, o) {
    const steps = { start: 1.10, up: [1.20, 1.50], down: [1.02, 1.01] }, picks = [];
    const ask = async m => {
      const later = Math.round(o.base * m);
      const opts = o.loss ? [{ label: `Pay ${this.rs(o.base)} today`, value: 'now' }, { label: `Pay ${this.rs(later)} after 12 months`, value: 'later' }] : [{ label: `Get ${this.rs(o.base)} today`, value: 'now' }, { label: `Get ${this.rs(later)} after 12 months`, value: 'later' }];
      const c = await g.choose({ eyebrow: o.eyebrow, title: o.loss ? 'You have to pay a fee. Which do you choose?' : 'You have won a prize. Which do you choose?', options: opts, row: true });
      picks.push({ m, pick: c.value }); o.tick(); return c.value;
    };
    /* for gains, "patient" = later. For losses, "patient" = pay now (not pushing the cost away). */
    const impatient = v => o.loss ? v === 'later' : v === 'now';
    let m = steps.start, lo = 1, hi = Infinity;
    if (impatient(await ask(m))) { lo = m; for (const u of steps.up) { if (impatient(await ask(u))) lo = u; else { hi = u; break; } } }
    else { hi = m; for (const dn of steps.down) { if (impatient(await ask(dn))) { lo = dn; break; } else hi = dn; } }
    return { lo, hi, picks, firstImpatient: impatient(picks[0].pick) };
  },
  async play(g) {
    let n = 0; const tick = () => g.progress(++n / 11);
    await g.say({ eyebrow: 'Before you start', title: 'Imagine the money is real', body: '<p>Nobody is watching and there is no right answer. For every choice, imagine that you are sure to get the money, on the day that is written.</p>', btn: 'Show me the first choice' });
    g.status('Money you get');
    const gain = await this.ladder(g, { base: 5000, eyebrow: 'A prize', tick });
    g.status('Money you pay');
    const loss = await this.ladder(g, { base: 5000, loss: true, eyebrow: 'A fee', tick });
    g.status('A bigger prize');
    const big = await this.ladder(g, { base: 50000, eyebrow: 'A bigger prize', tick });
    /* the same pair as the first choice, but both moved one year away */
    g.status('Both in the future');
    const far = await g.choose({ eyebrow: 'A prize, but not now', title: 'You have won a prize. Which do you choose?', options: [{ label: `Get ${this.rs(5000)} after 12 months`, value: 'sooner' }, { label: `Get ${this.rs(5500)} after 24 months`, value: 'later' }], row: true }); tick();
    const two = await g.choose({ eyebrow: 'A prize', title: 'You have won a prize. Which do you choose?', options: [{ label: `Get ${this.rs(5000)} today`, value: 'now' }, { label: `Get ${this.rs(7000)} after 24 months`, value: 'later' }], row: true }); tick();
    const br = l => ({ from: l.lo, to: l.hi === Infinity ? null : l.hi });
    return {
      gain: br(gain), loss: br(loss), big: br(big),
      tookNowFirst: gain.firstImpatient, waitedWhenBothFar: far.value === 'later', waitedTwoYearsFor7000: two.value === 'later',
      nowButWaitsWhenFar: gain.firstImpatient && far.value === 'later',
      morePatientForBig: big.lo < gain.lo, gainsDiscountedMoreThanFees: gain.lo > loss.lo,
      picks: [...gain.picks, ...loss.picks, ...big.picks].map(p => `${p.m}:${p.pick}`)
    };
  },
  _say(b) { const p = m => Math.round((m - 1) * 100) + '%'; return b.to == null ? 'more than 50% extra' : b.from === 1 ? `${p(b.to)} extra or less` : `between ${p(b.from)} and ${p(b.to)} extra`; },
  verdict(d) {
    const n = [d.nowButWaitsWhenFar, d.morePatientForBig, d.gainsDiscountedMoreThanFees].filter(Boolean).length;
    return { showed: d.gain.from > 1 || d.tookNowFirst, line: `To wait a year for a prize of ₹5,000, you wanted ${this._say(d.gain)}. Your choices showed ${n} of the 3 patterns that we looked for.` };
  },
  result(d) {
    const mid = b => b.to == null ? 0.6 : ((b.from + b.to) / 2 - 1), f = v => v >= 0.6 ? 'over 50%' : 'about ' + Math.round(v * 100) + '%';
    const row = (ok, name, text, pub) => `<div class="status-row"><b>${ok ? 'You showed it' : 'You did not'}</b><span><b>${name}.</b> ${text}${pub ? ` <span class="muted">${pub}</span>` : ''}</span></div>`;
    return `
    <div class="block"><h3>The extra money you wanted for waiting one year</h3>
      ${vsBars([{ label: 'A prize of ₹5,000', you: mid(d.gain), pub: null, max: 0.65, fmt: f }, { label: 'A prize of ₹50,000', you: mid(d.big), pub: null, max: 0.65, fmt: f }, { label: 'A fee of ₹5,000: the extra you would pay to pay it a year later', you: mid(d.loss), pub: null, max: 0.65, fmt: f }], { pub: false })}
      <div class="reading"><p>A bank gives about 7% for a year. If you wanted much more than that to wait, then a rupee next year is worth much less to you than a rupee today. In the study, people in every one of the 61 countries were like this.</p></div></div>
    <div class="block"><h3>Three patterns in your choices</h3><div>
      ${row(d.nowButWaitsWhenFar, 'Today is special', d.nowButWaitsWhenFar ? 'You took ₹5,000 today over ₹5,500 after a year. But when both were a year further away, you waited for the ₹5,500. The gap between them was the same 12 months both times.' : 'This pattern is: take ₹5,000 today over ₹5,500 after a year, but wait for the ₹5,500 when both are a year further away. Your choices did not do that.')}
      ${row(d.gainsDiscountedMoreThanFees, 'A prize and a fee are not treated alike', d.gainsDiscountedMoreThanFees ? 'You wanted more to wait for a prize than you would pay to push a fee away.' : 'You treated the prize and the fee about the same.', 'In the 61 countries, 40.1% of people showed this.')}
      ${row(d.morePatientForBig, 'More patience for a bigger amount', d.morePatientForBig ? 'You were ready to wait for a smaller share of extra money when the prize was ₹50,000.' : 'You wanted the same share of extra money, or more, for the bigger prize.', 'In the 61 countries, 13.8% of people showed this.')}
      </div>
      ${pubBars([{ label: 'People who showed at least one such pattern', pub: 54, max: 100, fmt: v => v + '%' }, { label: 'People who showed several', pub: 33, max: 100, fmt: v => v + '%' }], 'Ruggeri and others (2022): 13,629 people in 61 countries, five patterns')}
      <div class="reading">
        <p><strong>What this means for your own day.</strong> With money, the pull of "today" is weak when the money is real. With <b>work</b> it is strong. In a study where people chose how much boring work to do now and how much later, they pushed about a tenth more work to the later date when the choice was about today than when they had planned it a week before.</p>
        <p>This is what happens with an assignment. On Monday you plan to do half of it on Wednesday. On Wednesday, "today" has come, and you push it to Thursday. Your Monday plan was fine. So decide in advance, and make the decision hard to change: tell a friend the time, or sit with someone who is doing the same work.</p>
        <p>Our amounts in rupees and our three patterns are the lab's own simple versions. The study checked five patterns with its own rules, so your count and its percentages are not measured in exactly the same way.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>We gave you choices between money now and more money later. From your choices we worked out how much extra you want for waiting one year. Researchers call this <b>delay discounting</b> (a fancy name for: something later is worth less to us than the same thing now).</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Ruggeri and others (2022)</b> asked 13,629 people in 61 countries. The first question for people in the United States was $500 now or $550 in one year, and the amounts in other countries were set by the usual income there. People in every country discounted the later amount. 54% showed at least one of five known patterns in their choices, and 33% showed several.</li>
      <li><b>Imai, Rutter and Camerer (2021)</b> combined 220 estimates from 28 studies of the special pull of "today", which is called <b>present bias</b>. For real money it is close to zero. For work it is clear: people behave as if work done today costs about 10% more than the same work done later.</li>
      <li><b>Augenblick, Niederle and Sprenger (2015)</b> had students choose over seven weeks how much boring work to do on two dates. When the first date was today, they pushed about 9% more work to the later date than they had chosen a week earlier. Given the chance, 59% chose to lock their plan in advance.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. The 61-country study is itself a very large repeat of earlier work. The work study was repeated with 200 more students and gave almost the same number, and again by Augenblick and Rabin (2019).</span></div>
      <div class="status-row"><b>Challenged</b><span>The old textbook claim is that people are strongly present-biased about money. With real payments that bias is small. The exact mathematical shape of discounting ("hyperbolic") is also argued about.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds in part. We all discount the future, and "today" pulls hard when the thing is work. For real money the pull of "today" is weak.</span></div>
    </div></section>
  <section><h2>Related claims and what happened to them</h2>
    <ul>
      <li><b>The marshmallow test.</b> A larger repeat (Watts, Duncan and Quan, 2018) found a link half the size of the first study, and most of it went away once the family's background was counted. In their late forties, the first children showed no link with money or career (Benjamin and others, 2020).</li>
      <li><b>Deadlines you set for yourself.</b> The famous study (Ariely and Wertenbroch, 2002) was withdrawn by its journal in September 2026. A repeat with 124 people found that the kind of deadline made no difference to the work. What holds is that people want such deadlines.</li>
      <li><b>Procrastination and marks.</b> Students who delay more get somewhat lower marks, but in a study of 73,608 submissions the time of submission explained less than 1% of the difference in marks.</li>
      <li><b>Doing a job early only to get it out of the way.</b> In Rosenbaum, Gong and Potts (2014), students chose to carry the nearer of two buckets, although it meant carrying it further. Other laboratories found it again. The task needs real carrying, so there is no game for it here.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Ruggeri, K., and others (2022). The globalizability of temporal discounting. <em>Nature Human Behaviour, 6</em>, 1386–1397. Read in full.</li>
      <li>Imai, T., Rutter, T. A., and Camerer, C. F. (2021). Meta-analysis of present-bias estimation using convex time budgets. <em>The Economic Journal, 131</em>, 1788–1814. Read in full as a working paper.</li>
      <li>Augenblick, N., Niederle, M., and Sprenger, C. (2015). Working over time. <em>Quarterly Journal of Economics, 130</em>, 1067–1115. Read in full as a working paper.</li>
      <li>Augenblick and Rabin (2019); Benjamin and others (2020). Abstracts only.</li>
      <li>Watts, T. W., Duncan, G. J., and Quan, H. (2018). <em>Psychological Science, 29</em>, 1159–1177. Read in full.</li>
      <li>Ariely and Wertenbroch (2002), read in full; retraction seen in the PubMed record. Hyndman and Bisin (2026), read as a preprint.</li>
      <li>Cormack, Eagle and Davies (2020), first pages read. Rosenbaum, Gong and Potts (2014), <em>Psychological Science, 25</em>, read in full.</li>
      <li>What is the lab's own: the amounts in rupees, the ladder of three choices, the three patterns and how they are counted, and the 7% for a bank.</li>
    </ul></section>`
};
