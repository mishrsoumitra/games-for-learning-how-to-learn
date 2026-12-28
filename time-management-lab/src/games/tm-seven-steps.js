/* Time Management Lab — game: Seven steps in a row.
   Short interruptions and losing your place (Altmann, Trafton & Hambrick 2014, the UNRAVEL task;
   Monk, Trafton & Boehm-Davis 2008 for the slower first action after an interruption). */
const GAME = {
  id: 'tm-seven-steps',
  title: 'Seven steps in a row',
  kind: 'A place-keeping game',
  time: 'About 6 minutes',
  needs: 'A keyboard helps',
  does: 'You answer seven small questions about a letter and a digit, always in the same order, again and again. Now and then we stop you and ask you to type four letters. Then you carry on from where you were.',
  card: 'Answer seven small questions in a fixed order, again and again. Now and then we stop you to type four letters. Then carry on from where you were.',
  steps: [
    'A letter and a digit come up. You answer one question about them, then the next question about a new pair, and so on. The seven questions always come in the order U, N, R, A, V, E, L.',
    'The screen does not tell you which question you are on. You have to keep your place yourself.',
    'Sometimes a box asks you to type four letters. Type them, press Enter, and then go on with the next question in the order.'
  ],
  RULES: [
    { s: 'U', a: ['u', 'Underlined'], b: ['i', 'Italic'], q: 'One character is underlined or in italics. Which?' },
    { s: 'N', a: ['n', 'Near'], b: ['f', 'Far'], q: 'Is the letter near the start of the alphabet (A, B) or far from it (U, X)?' },
    { s: 'R', a: ['r', 'Red'], b: ['y', 'Yellow'], q: 'One character is coloured. Is it red or yellow?' },
    { s: 'A', a: ['a', 'Above'], b: ['b', 'Below'], q: 'One character is outside the box. Is it above or below the box?' },
    { s: 'V', a: ['v', 'Vowel'], b: ['c', 'Consonant'], q: 'Is the letter a vowel (A, U) or a consonant (B, X)?' },
    { s: 'E', a: ['e', 'Even'], b: ['o', 'Odd'], q: 'Is the digit even or odd?' },
    { s: 'L', a: ['l', 'Less'], b: ['m', 'More'], q: 'Is the digit less than 5 or more than 5?' }
  ],
  css: `.uv{display:flex;flex-direction:column;align-items:center;gap:14px}
  .uv-stim{position:relative;width:150px;height:170px;flex:none}
  .uv-box{position:absolute;left:35px;top:45px;width:80px;height:80px;border:2px solid var(--hairline-2);border-radius:4px;background:var(--ground)}
  .uv-ch{position:absolute;left:0;width:150px;text-align:center;font-size:40px;line-height:44px;font-weight:550;color:var(--ink)}
  .uv-ch.in{top:63px} .uv-ch.above{top:0} .uv-ch.below{top:126px}
  .uv-ch.red{color:#D63A2A} .uv-ch.yellow{color:#D4A317}
  .uv-ch.ul span{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:3px} .uv-ch.it span{font-style:italic;display:inline-block;transform:skewX(-14deg)}
  .uv-sheet{display:grid;grid-template-columns:auto 1fr 1fr;gap:6px 8px;width:min(100%,440px);align-items:center}
  .uv-sheet b{font-size:18px;font-weight:650;color:var(--accent-ink);width:22px;text-align:center}
  .uv-sheet button{min-height:38px;padding:4px 8px;border:1.5px solid var(--hairline-2);border-radius:8px;background:var(--ground);color:var(--ink);font-size:15px;font-weight:500;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:6px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .uv-sheet button:active{background:var(--accent-soft)}
  .uv-sheet.hint .now{border-color:var(--border-emphasis-brand-default);background:var(--accent-soft)}
  .uv-code{font-size:36px;letter-spacing:.3em;font-weight:650;text-align:center;padding:10px 0}
  .uv-in{font:inherit;font-size:24px;letter-spacing:.2em;text-transform:uppercase;text-align:center;width:200px;min-height:52px;border:1.5px solid var(--hairline-2);border-radius:8px;background:var(--ground);color:var(--ink)}
  @media (hover:none){.uv-sheet kbd{display:none}}
  @media (max-height:740px){.uv-stim{transform:scale(.8);margin:-16px 0}}`,
  stim() {
    const L = pick(['A', 'B', 'U', 'X']), D = pick(['1', '2', '8', '9']);
    const out = pick([0, 1]), where = pick(['above', 'below']), fmtOn = pick([0, 1]), fmt = pick(['ul', 'it']), colOn = pick([0, 1]), col = pick(['red', 'yellow']);
    const ch = [L, D];
    const html = ch.map((c, i) => `<div class="uv-ch ${i === out ? where : 'in'} ${i === fmtOn ? fmt : ''} ${i === colOn ? col : ''}"><span>${c}</span></div>`).join('');
    const d = +D;
    return { html, ans: { U: fmt === 'ul' ? 'u' : 'i', N: 'AB'.includes(L) ? 'n' : 'f', R: col === 'red' ? 'r' : 'y', A: where === 'above' ? 'a' : 'b', V: 'AU'.includes(L) ? 'v' : 'c', E: d % 2 ? 'o' : 'e', L: d < 5 ? 'l' : 'm' } };
  },
  sheet() { return this.RULES.map(r => `<b>${r.s}</b><button data-k="${r.a[0]}" data-s="${r.s}">${r.a[1]}<kbd>${r.a[0]}</kbd></button><button data-k="${r.b[0]}" data-s="${r.s}">${r.b[1]}<kbd>${r.b[0]}</kbd></button>`).join(''); },
  async interrupt(g) {
    const t0 = now();
    for (;;) {
      const code = Array.from({ length: 4 }, () => pick('BCDFGHJKMPQRSTWXZ'.split(''))).join('');
      g.botCode = code; g.expectSel = null;
      g.html(`<div class="q-eyebrow">Stop for a moment</div><h2 class="q-title">Type these four letters, and then press Enter</h2><div class="uv-code">${code}</div><div class="answer-row" style="justify-content:center"><input class="uv-in" id="uvCode" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn btn-primary" id="uvGo">Enter</button></div><p class="q-note" style="text-align:center">After this, go on with your next step.</p>`);
      const inp = $('#uvCode'); inp.focus();
      const typed = await g.ask(done => { const fin = () => { off(); done(inp.value.trim().toUpperCase()); }; const off = g.keys(e => { if (e.key === 'Enter') { e.preventDefault(); fin(); } }); $('#uvGo').addEventListener('click', fin); });
      if (typed === code) return Math.round(now() - t0);
    }
  },
  /* one block of trials. practice = show which row is next. Returns the list of trials. */
  async block(g, n, nInt, practice, from, total) {
    const S = 'UNRAVEL', keyStep = {}; this.RULES.forEach(r => { keyStep[r.a[0]] = r.s; keyStep[r.b[0]] = r.s; });
    /* interruptions come after a response, about every 6 trials, never in the first 3 */
    const at = new Set(); if (nInt) { let pos = 0; for (let i = 0; i < nInt; i++) { pos += 3 + Math.min(6, Math.round(-Math.log(1 - Math.random()) * 3)); if (pos < n - 1) at.add(pos); } }
    const draw = () => { g.html(`<div class="uv"><div class="uv-stim"><div class="uv-box"></div><div id="uvStim"></div></div><div class="fb" id="uvFb">&nbsp;</div><div class="uv-sheet${practice ? ' hint' : ''}" id="uvSheet">${this.sheet()}</div></div>`); $$('#uvSheet button').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (hit) hit(b.dataset.k); })); };
    let hit = null;
    const off = g.keys(e => { if (e.metaKey || e.ctrlKey || e.repeat) return; const k = e.key.toLowerCase(); if (keyStep[k] && hit) { e.preventDefault(); hit(k); } });
    draw();
    const trials = []; let prev = this._last == null ? 6 : this._last, after = false;
    g.expectTick = g.expectTick || 0;
    for (let i = 0; i < n; i++) {
      const st = this.stim(), want = S[(prev + 1) % 7];
      $('#uvStim').innerHTML = st.html;
      if (practice) { $$('#uvSheet button').forEach(b => b.classList.toggle('now', b.dataset.s === want)); }
      g.expectSel = `#uvSheet [data-k="${st.ans[want]}"]`; g.expectAlt = `#uvSheet [data-k="${st.ans[S[(prev + 2) % 7]]}"]`; g.expectTick++; g.botSlow = after ? 500 : 250;
      const t0 = now();
      const k = await g.ask(done => { hit = key => { hit = null; done(key); }; });
      const did = keyStep[k], seqOk = did === want, ansOk = st.ans[did] === k;
      trials.push({ want, did, seqOk, ansOk, after, t: Math.round(now() - t0) });
      if (practice) { const f = $('#uvFb'); f.textContent = !seqOk ? `The next step was ${want}. Carry on from ${S[(S.indexOf(want) + 1) % 7]}.` : !ansOk ? 'Right step, wrong answer.' : '\u00a0'; f.className = 'fb' + (seqOk && ansOk ? '' : ' bad'); prev = S.indexOf(want); }
      else prev = S.indexOf(did);
      after = false;
      g.progress((from + i + 1) / total);
      if (at.has(i)) { await this.interrupt(g); after = true; draw(); }
    }
    off(); this._last = prev; g.expectSel = null;
    return trials;
  },
  async play(g) {
    this._last = null;
    const P = 14, N = 49, total = P + N;
    await g.say({ eyebrow: 'The seven steps', title: 'U, N, R, A, V, E, L', body: '<p>A letter and a digit come up with a box. One of them is underlined or in italics, one is red or yellow, and one is outside the box.</p><p>You answer seven questions, one for each new pair, always in this order:</p><ol>' + this.RULES.map(r => `<li><b>${r.s}</b>: ${r.q}</li>`).join('') + '</ol><p>The sheet with all seven steps stays on the screen. After L you start again from U.</p>', btn: 'Try two rounds for practice' });
    g.status('Practice');
    await g.say({ eyebrow: 'Practice', title: 'In the practice, the next step is marked in blue', body: '<p>Tap the answer in the marked row, or press its key. Do the seven steps twice.</p>', btn: 'Start the practice' });
    await this.block(g, P, 0, true, 0, total);
    await g.say({ eyebrow: 'Now the real game', title: 'From now on, nothing is marked', body: '<p>You have to remember which step comes next. Start from <b>U</b>.</p><p>Now and then a box will ask you to type four letters. Type them, press Enter, and go on with the step that was next. Nobody will tell you which step it was.</p><p>If you lose your place, pick the step you think is right and carry on from there.</p>', btn: 'Start' });
    g.status('Seven steps in a row');
    this._last = 6;
    const tr = await this.block(g, N, 8, false, P, total);
    const A = tr.filter(x => x.after), O = tr.filter((x, i) => !x.after && i > 0);
    const rate = (a, f) => a.length ? a.filter(f).length / a.length : NaN;
    return {
      interruptions: A.length,
      lostPlaceAfter: round(rate(A, x => !x.seqOk), 3), lostPlaceOther: round(rate(O, x => !x.seqOk), 3),
      wrongAnswerAfter: round(rate(A, x => x.seqOk && !x.ansOk), 3), wrongAnswerOther: round(rate(O, x => x.seqOk && !x.ansOk), 3),
      secondsAfter: round(med(A.map(x => x.t)) / 1000, 2), secondsOther: round(med(O.map(x => x.t)) / 1000, 2),
      trials: tr.map(x => `${x.want}${x.did}${x.seqOk ? 1 : 0}${x.ansOk ? 1 : 0}${x.after ? 'i' : ''}${x.t}`)
    };
  },
  verdict(d) {
    const slower = d.secondsAfter - d.secondsOther;
    return { showed: d.lostPlaceAfter > d.lostPlaceOther || slower >= 0.3, line: `Right after an interruption you lost your place ${pct(d.lostPlaceAfter)} of the time and took ${d.secondsAfter} s. On the other steps you lost it ${pct(d.lostPlaceOther)} of the time and took ${d.secondsOther} s.` };
  },
  result(d) {
    const s = v => round(v, 2) + ' s';
    return `
    <div class="block"><h3>How often you went to the wrong step</h3>
      ${vsBars([
        { label: 'The first step after an interruption', you: d.lostPlaceAfter, pub: 0.058, max: Math.max(0.2, d.lostPlaceAfter, d.lostPlaceOther) * 1.1, fmt: v => round(v * 100, 1) + '%', publabel: 'Altmann and others' },
        { label: 'All the other steps', you: d.lostPlaceOther, pub: 0.018, max: Math.max(0.2, d.lostPlaceAfter, d.lostPlaceOther) * 1.1, fmt: v => round(v * 100, 1) + '%', publabel: 'Altmann and others' }
      ], { pub: 'Altmann, Trafton and Hambrick (2014), Experiment 1, 200 students' })}</div>
    <div class="block"><h3>How long you took for a step</h3>
      ${vsBars([
        { label: 'The first step after an interruption', you: d.secondsAfter, pub: 3.04, max: Math.max(4, d.secondsAfter) * 1.05, fmt: s, publabel: 'Altmann and others' },
        { label: 'All the other steps', you: d.secondsOther, pub: 2.73, max: Math.max(4, d.secondsAfter) * 1.05, fmt: s, publabel: 'Altmann and others' }
      ], { pub: 'Altmann, Trafton and Hambrick (2014), Experiment 1' })}
      <div class="reading">
        <p>We stopped you ${d.interruptions} times, for about four seconds each time. The four letters had nothing to do with the seven steps. ${d.lostPlaceAfter > d.lostPlaceOther ? 'That was enough to push the step you were on out of your head.' : 'In the study, that was enough to make people lose their place about three times as often.'}</p>
        <p>You had only ${d.interruptions} interruptions, so one slip changes your first bar a lot. In the study, 200 students had 40 interruptions each. Their answers to the questions did not get worse after an interruption (yours: ${pct(d.wrongAnswerAfter)} wrong after, ${pct(d.wrongAnswerOther)} wrong otherwise). What got worse was knowing <b>where they were</b>.</p>
        <p><strong>What this means for your own day.</strong> You are in the middle of a derivation and a message comes. You read it in three seconds and look back at the page. The Maths is still there in your head, but "which line was I on, and what was I going to do next?" is gone. That is how a step gets skipped or done twice.</p>
        <p>Before you look away from your work, write one word about your next step. In another study, people who were given a few seconds before the interruption lost much less.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You had to keep your place in a list of seven steps with no help from the screen. Then we interrupted you for a few seconds with a job that had nothing to do with the steps. We measured how often you came back to the wrong step, and how long the first step took.</p>
    <p>The task is called UNRAVEL, after the first letters of its seven steps. Altmann, Trafton and Hambrick built it in 2014 to copy work where the order matters, such as a procedure in a hospital or the steps of a long calculation.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Altmann, Trafton and Hambrick (2014)</b> tested 300 students. With an interruption of about 4.4 seconds (type four characters), people went to the wrong step on 5.8% of the first steps after an interruption, against 1.8% of the other steps. With an interruption of about 2.8 seconds (two letters) it was 4.3% against 2.0%.</li>
      <li>Wrong answers on the right step did not go up. Only the place in the order was lost.</li>
      <li>The first step after an interruption was a little slower with the longer interruption (3.04 seconds against 2.73).</li>
      <li><b>Monk, Trafton and Boehm-Davis (2008)</b> interrupted people who were programming a video recorder. The first action after an interruption took 1.55 seconds, against 0.95 seconds between two normal actions. Longer interruptions gave a longer delay.</li>
      <li><b>Altmann and Trafton (2007)</b> looked at 13,377 interruptions of 30 to 45 seconds. People stayed slower for about the first ten actions after they came back.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, several times. Later studies found that longer interruptions give more lost places (Altmann, Trafton and Hambrick, 2017), and that interruptions lower the quality of an essay (Foroughi and others, 2014).</span></div>
      <div class="status-row"><b>Challenged</b><span>We found no study that failed to find it. But almost all of this work comes from two groups of researchers who work together, so it has not yet been tested by many independent laboratories.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds.</span></div>
    </div></section>
  <section><h2>Two claims we did not use</h2>
    <ul>
      <li><b>"It takes 23 minutes to get back your focus."</b> The paper behind this (Mark, Gonzalez and Harris, 2005) found that office workers came back to an interrupted piece of work after 25 minutes 26 seconds on average, with two other pieces of work in between. It did not measure focus.</li>
      <li><b>"A part of your attention stays on the last task" (attention residue).</b> This comes from Leroy (2009). We found no other group that repeated it, so there is no game for it.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Altmann, E. M., Trafton, J. G., and Hambrick, D. Z. (2014). Momentary interruptions can derail the train of thought. <em>Journal of Experimental Psychology: General, 143</em>, 215–226. Read in full.</li>
      <li>Monk, C. A., Trafton, J. G., and Boehm-Davis, D. A. (2008). <em>Journal of Experimental Psychology: Applied, 14</em>, 299–313. Read in full.</li>
      <li>Altmann, E. M., and Trafton, J. G. (2007). Timecourse of recovery from task interruption. <em>Psychonomic Bulletin and Review, 14</em>, 1079–1084. Read in full.</li>
      <li>Altmann, Trafton and Hambrick (2017); Foroughi and others (2014, 2015). Abstracts only.</li>
      <li>Mark, G., Gonzalez, V. M., and Harris, J. (2005). No task left behind? CHI 2005. Read in full.</li>
      <li>What is the lab's own: 49 steps with about 8 interruptions (the study had about 260 steps with 40), buttons on the screen next to the keys, and the short practice.</li>
    </ul></section>`
};
