/* Time Management Lab — game: Find the odd dot.
   The goal gradient: people speed up as a visible goal gets near
   (Kivetz, Urminsky & Zheng 2006; Cryder, Loewenstein & Seltman 2013; Devine and others 2025). */
const GAME = {
  id: 'tm-progress-bar',
  title: 'Find the odd dot',
  kind: 'A reaction game',
  time: 'About 3 minutes',
  needs: 'One finger',
  does: 'Three blue circles come up, each with a white dot. Two dots are in the same place and one is not. Tap the odd one before the time is over. You play two rounds of 40 correct answers.',
  card: 'Three blue circles come up, each with a white dot. Tap the one whose dot is in a different place, as fast as you can. You play two rounds.',
  steps: [
    'Three circles come up. In two of them the white dot is in the same place, at the top or at the bottom. Tap the circle that is different.',
    'You have less than a second for each one. On a keyboard you can press <kbd>1</kbd>, <kbd>2</kbd> or <kbd>3</kbd>.',
    'A round ends when you have 40 correct answers. There are two rounds.'
  ],
  QUOTA: 40, LIMIT: 900,
  css: `.pb{display:flex;flex-direction:column;align-items:center;gap:22px}
  .pb-bar{width:min(100%,520px);height:18px;border-radius:9px;background:var(--surface-2);overflow:hidden;border:1px solid var(--hairline)}
  .pb-bar i{display:block;height:100%;width:0;background:#2E9E5B;transition:width .15s}
  .pb-bar.off i{width:100%!important;background:repeating-linear-gradient(45deg,var(--hairline),var(--hairline) 8px,var(--surface-2) 8px,var(--surface-2) 16px)}
  .pb-cap{font-size:14px;color:var(--muted);min-height:22px;text-align:center}
  .pb-row{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(10px,4cqw,28px);width:min(100%,460px)}
  .pb-c{aspect-ratio:1;border-radius:50%;border:0;background:#2F6FD6;position:relative;cursor:pointer;padding:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .pb-c::after{content:"";position:absolute;left:50%;width:16%;aspect-ratio:1;border-radius:50%;background:#fff;transform:translateX(-50%)}
  .pb-c.top::after{top:14%} .pb-c.bot::after{bottom:14%}
  .pb-row.wait .pb-c{background:var(--surface-2);cursor:default} .pb-row.wait .pb-c::after{display:none}`,
  async round(g, n, showBar) {
    g.html(`<div class="pb"><div class="pb-cap" id="pbCap">${showBar ? 'The green bar fills up with every correct answer.' : 'The bar is hidden in this round. You still need 40 correct answers.'}</div><div class="pb-bar${showBar ? '' : ' off'}"><i id="pbFill"></i></div><div class="pb-row wait" id="pbRow"><button class="pb-c" data-i="0"></button><button class="pb-c" data-i="1"></button><button class="pb-c" data-i="2"></button></div><div class="fb" id="pbFb">&nbsp;</div></div>`);
    const row = $('#pbRow'), cs = $$('.pb-c', row), fill = $('#pbFill'), fb = $('#pbFb');
    let hit = null;
    cs.forEach(c => c.addEventListener('pointerdown', e => { e.preventDefault(); if (hit) hit(+c.dataset.i); }));
    const off = g.keys(e => { const i = '123'.indexOf(e.key); if (i >= 0 && hit) { e.preventDefault(); hit(i); } });
    const stamps = [], t0 = now(); let right = 0, tried = 0;
    g.expectTick = g.expectTick || 0;
    while (right < this.QUOTA) {
      row.classList.add('wait'); await g.wait(280);
      const odd = rnd(3), oddTop = Math.random() < 0.5;
      cs.forEach((c, i) => { c.className = 'pb-c ' + ((i === odd) === oddTop ? 'top' : 'bot'); });
      row.classList.remove('wait');
      g.expectSel = `.pb-c[data-i="${odd}"]`; g.expectAlt = `.pb-c[data-i="${(odd + 1) % 3}"]`; g.expectTick++;
      const r = await g.ask(done => { const t = g.later(() => { hit = null; done(-1); }, this.LIMIT); hit = i => { hit = null; g.cancel(t); done(i); }; });
      tried++;
      if (r === odd) { right++; stamps.push(Math.round(now() - t0)); fb.textContent = '\u00a0'; if (showBar) fill.style.width = right / this.QUOTA * 100 + '%'; }
      else { fb.textContent = r < 0 ? 'Too late' : 'That was not the odd one'; fb.className = 'fb bad'; }
      g.progress((n - 1) / 2 + right / this.QUOTA / 2);
    }
    off(); g.expectSel = null;
    /* correct answers per second in each fifth of the round */
    const k = this.QUOTA / 5, fifths = [];
    for (let i = 0; i < 5; i++) { const a = i ? stamps[i * k - 1] : 0, b = stamps[(i + 1) * k - 1]; fifths.push(round(k / ((b - a) / 1000), 3)); }
    return { fifths, tried, seconds: round(stamps[stamps.length - 1] / 1000, 1) };
  },
  async play(g) {
    await g.say({ eyebrow: 'How to play', title: 'Tap the circle whose dot is in a different place', body: `<p>Three blue circles come up together. Each has a small white dot. In two circles the dot is in the same place. Tap the third one.</p><p>You have ${this.LIMIT / 1000} seconds for each. A round ends when you have ${this.QUOTA} correct answers, so the faster and more correct you are, the sooner it ends.</p>`, btn: 'Start round 1' });
    const order = shuffle([true, false]), out = {};
    for (let i = 0; i < 2; i++) {
      if (i) await g.say({ eyebrow: 'Round 2 of 2', title: order[1] ? 'In this round you can see the bar' : 'In this round the bar is hidden', body: `<p>${order[1] ? 'A green bar fills up with every correct answer. When it is full, the round is over.' : 'The job is the same, and you still need 40 correct answers. But you can\'t see how many you have.'}</p>`, btn: 'Start round 2' });
      g.status(`Round ${i + 1} of 2`); await g.countdown(`Round ${i + 1} of 2`);
      out[order[i] ? 'bar' : 'hidden'] = await this.round(g, i + 1, order[i]);
    }
    out.barCame = order[0] ? 'first' : 'second';
    return out;
  },
  _gain(f) { return f[4] - avg(f.slice(1, 4)); },
  verdict(d) {
    const gb = this._gain(d.bar.fifths), gh = this._gain(d.hidden.fifths), p = v => Math.round(v * 100) / 100;
    return { showed: gb > 0.03 && gb > gh + 0.03, line: `With the bar on the screen, your speed in the last fifth of the round was ${gb >= 0 ? p(gb) + ' correct answers a second higher' : p(-gb) + ' correct answers a second lower'} than in the middle of the round.` };
  },
  result(d) {
    const mx = Math.max(...d.bar.fifths, ...d.hidden.fifths) * 1.15, names = ['Start', '', 'Middle', '', 'End'];
    const chart = lineChart([{ cls: 'pub', pts: d.hidden.fifths.map((v, i) => [i, v]) }, { cls: 'you', pts: d.bar.fifths.map((v, i) => [i, v]) }], { x0: -0.3, x1: 4.3, y0: 0, y1: mx, yt: [0, round(mx / 2, 1), round(mx, 1)], xt: names.map((n, i) => [i, n]), xl: 'The round, cut into five equal parts', label: 'Correct answers per second through the round' });
    const gb = this._gain(d.bar.fifths), gh = this._gain(d.hidden.fifths);
    return `
    <div class="block"><h3>Correct answers in a second, from the start of the round to the end</h3>
      <div class="legend"><span><i></i>You, with the bar on the screen</span><span><i class="pub"></i>You, with the bar hidden</span></div>
      ${chart}
      ${cells([{ k: 'With the bar', v: (gb >= 0 ? '+' : '') + round(gb, 2), d: 'last fifth against the middle, in correct answers a second' }, { k: 'Bar hidden', v: (gh >= 0 ? '+' : '') + round(gh, 2), d: 'last fifth against the middle' }, { k: 'Time for the round', v: d.bar.seconds + ' s', d: 'with the bar; ' + d.hidden.seconds + ' s with it hidden' }])}
      <div class="reading">
        <p>${gb > 0.03 && gb > gh + 0.03 ? 'When you could see the bar getting full, you went faster near the end. With the bar hidden, the end of the round did not pull you in the same way.' : 'In your data the bar did not make a clear difference near the end. With only 8 answers in each fifth, one slow answer can change the picture, so play it again and see.'}</p>
        <p>In this game both lines are yours. The grey line is you with the bar hidden. The published figures are in the next block.</p>
      </div></div>
    <div class="block"><h3>What the published studies found</h3>
      ${pubBars([{ label: 'A plain coffee card that needs 10 stamps', pub: 15.6, max: 16, fmt: v => v + ' days to fill' }, { label: 'A 12-stamp card with 2 stamps already on it (also 10 purchases)', pub: 12.7, max: 16, fmt: v => v + ' days to fill' }], 'Kivetz, Urminsky and Zheng (2006)')}
      <div class="reading">
        <p>Customers with a coffee card bought their coffees faster and faster as the card got full: the gap between two purchases became about 20% shorter from the start of the card to the end. People who got a card that looked already started finished it almost three days sooner, although both groups had to buy 10 coffees.</p>
        <p><strong>What this means for your own day.</strong> The start of a long job is where you are slowest, because the end is not in sight. So cut the job into parts that have their own end. "Twelve problems" is one far goal. "Three sets of four problems" gives you three ends to speed up for. And keep the count where you can see it.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You did the same round twice. In one round you could see a bar filling up towards the goal. In the other round the bar was hidden. We measured how fast you earned correct answers at the start, in the middle and at the end of each round.</p>
    <p>The idea is called the <b>goal gradient</b>: the nearer we are to a goal, the harder we work for it. Clark Hull first saw it in 1932, in rats that ran faster as they got near the food.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Kivetz, Urminsky and Zheng (2006)</b> followed 949 finished coffee cards with about 10,000 purchases. The time between two purchases fell by 20% (0.7 days) from the start of the card to the end. A 12-stamp card with 2 stamps given free was finished in 12.7 days, and a plain 10-stamp card in 15.6 days.</li>
      <li><b>Cryder, Loewenstein and Seltman (2013)</b> looked at 209 loans on a charity website. When a loan was less than one third funded, the rate of contributions was 6.7% an hour. When it was more than two thirds funded, the rate was 12.8% an hour.</li>
      <li><b>Devine and others (2025)</b> used the game you played, with 81 people. Correct answers in a second went up near the end of a round when the progress bar was shown, and people looked at the bar much more often near the goal. It repeated their own result from 2024.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, in shops, on websites and in the laboratory, by different groups.</span></div>
      <div class="status-row"><b>Challenged</b><span>Bonezzi, Brendl and De Angelis (2011) found that effort can be high at the start too and lowest in the middle, like the letter U. So "slow start, fast finish" is not the only shape.</span></div>
      <div class="status-row"><b>Weaker part</b><span>The idea that a head start (free stamps) makes people finish more often comes from two field studies, and we found no repeat of them. We show the coffee-card numbers because they were read in the paper itself.</span></div>
      <div class="status-row"><b>Our verdict</b><span>The speeding up near a goal holds.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Kivetz, R., Urminsky, O., and Zheng, Y. (2006). The goal-gradient hypothesis resurrected. <em>Journal of Marketing Research, 43</em>, 39–58. Read in full.</li>
      <li>Cryder, C. E., Loewenstein, G., and Seltman, H. (2013). Goal gradient in helping behavior. <em>Journal of Experimental Social Psychology, 49</em>, 1078–1083. Read in full.</li>
      <li>Devine, S., and others (2025). <em>Psychonomic Bulletin and Review, 32</em>, 1531. Read in full. Its numbers are in graphs, so none are shown here.</li>
      <li>Bonezzi, A., Brendl, C. M., and De Angelis, M. (2011). Stuck in the middle. <em>Psychological Science, 22</em>. Abstract only.</li>
      <li>Hull (1932) and Nunes and Drèze (2006) were not opened.</li>
      <li>What is the lab's own: 40 correct answers in a round, 0.9 seconds for each (the study used 0.75), and tapping in place of three keys.</li>
    </ul></section>`
};
