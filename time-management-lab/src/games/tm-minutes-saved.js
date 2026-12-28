/* Time Management Lab — game: How many minutes do you save?
   The time-saving bias (Svenson 2008; Peer 2010; Peer & Gamliel 2013). */
const GAME = {
  id: 'tm-minutes-saved',
  title: 'How many minutes do you save?',
  kind: 'Eight short questions',
  time: 'About 3 minutes',
  needs: 'No calculator',
  does: 'You are late and you drive faster. How many minutes do you really save? Answer eight questions from your gut, without a calculator, and then see the real answers next to yours.',
  card: 'You are late and you drive faster. Type how many minutes you save, without a calculator. Then see the real answers next to yours.',
  steps: [
    'You read about a trip and a change of speed. You type how many minutes the faster speed saves.',
    'Answer quickly, the way you would decide on the road. Don\'t use a calculator and don\'t write anything down.',
    'The last four questions give you one more piece of information. Use it.'
  ],

  /* km, old speed, new speed. "low" items start from a low speed, "high" items from a high speed. */
  items: {
    speed: [
      { id: 'a', kind: 'low', km: 20, v1: 20, v2: 40 },
      { id: 'b', kind: 'low', km: 40, v1: 40, v2: 60 },
      { id: 'c', kind: 'high', km: 20, v1: 50, v2: 100 },
      { id: 'd', kind: 'high', km: 100, v1: 100, v2: 130 }
    ],
    pace: [
      { id: 'e', kind: 'low', km: 30, v1: 30, v2: 60 },
      { id: 'f', kind: 'low', km: 10, v1: 10, v2: 15 },
      { id: 'g', kind: 'high', km: 30, v1: 60, v2: 120 },
      { id: 'h', kind: 'high', km: 100, v1: 80, v2: 100 }
    ]
  },
  truth(it) { return it.km / it.v1 * 60 - it.km / it.v2 * 60; },

  async play(g) {
    const T = this.truth;
    await g.say({ eyebrow: 'Before you start', title: 'Answer from your gut', body: '<p>Every question is about a trip by road. You type the number of minutes that the faster speed saves.</p><p>Don\'t calculate on paper. Give the answer that feels right, within about fifteen seconds.</p>', btn: 'Show me the first question' });
    const out = { speed: [], pace: [] };
    const all = [...shuffle(this.items.speed).map(i => ['speed', i]), ...shuffle(this.items.pace).map(i => ['pace', i])];
    /* one choice question between the two blocks, Svenson's kind */
    for (let n = 0; n < all.length; n++) {
      const [block, it] = all[n];
      g.progress(n / (all.length + 1)); g.status(`Question ${n + 1} of ${all.length + 1}`);
      if (n === 4) {
        const c = await g.choose({ eyebrow: 'Question 5', title: 'Which change saves you more time on a 10 km road?', body: '<p>You can make only one of these two changes.</p>', options: [{ label: 'Go at 40 km/h in place of 30 km/h', value: 'low' }, { label: 'Go at 110 km/h in place of 70 km/h', value: 'high' }, { label: 'Both save about the same', value: 'same' }] });
        out.pick = c.value;
        await g.say({ eyebrow: 'One more piece of information', title: 'The next four questions also tell you the pace', body: '<p>Pace is the number of minutes you take for every 10 km. At 30 km/h your pace is 20 minutes for every 10 km. At 60 km/h your pace is 10 minutes for every 10 km.</p><p>Read the pace before you answer.</p>', btn: 'Go on' });
      }
      const pace = v => round(600 / v, 1);
      const body = `<p>Your trip is <b>${it.km} km</b> long. You usually drive it at <b>${it.v1} km/h</b>. Today you drive it at <b>${it.v2} km/h</b>.</p>` +
        (block === 'pace' ? `<p>At ${it.v1} km/h your pace is <b>${pace(it.v1)} minutes for every 10 km</b>. At ${it.v2} km/h your pace is <b>${pace(it.v2)} minutes for every 10 km</b>.</p>` : '');
      const t0 = now();
      const v = await g.number({ eyebrow: `Question ${n < 4 ? n + 1 : n + 2}`, title: 'How many minutes do you save today?', body, unit: 'minutes', min: 0, max: 600 });
      out[block].push({ item: it.id, kind: it.kind, km: it.km, v1: it.v1, v2: it.v2, answer: v, real: round(T(it), 1), seconds: round((now() - t0) / 1000, 1) });
    }
    return out;
  },

  /* signed error as a share of the real saving: minus = you said less than the truth */
  _err(list, kind) { const a = list.filter(x => x.kind === kind).map(x => (x.answer - x.real) / x.real); return avg(a); },
  _right(list) { return list.filter(x => Math.abs(x.answer - x.real) <= Math.max(1, x.real * 0.1)).length; },
  verdict(d) {
    const lo = this._err(d.speed, 'low'), hi = this._err(d.speed, 'high');
    const showed = (lo < -0.05 ? 1 : 0) + (hi > 0.05 ? 1 : 0) + (d.pick === 'high' ? 1 : 0) >= 2;
    const r1 = this._right(d.speed), r2 = this._right(d.pace);
    return { showed, line: `With only the speeds you got ${r1} of 4 right. With the pace also shown you got ${r2} of 4 right.` };
  },
  result(d) {
    const lo = this._err(d.speed, 'low'), hi = this._err(d.speed, 'high');
    const row = x => ({ label: `${x.km} km, ${x.v1} to ${x.v2} km/h`, you: x.answer, pub: x.real, publabel: 'the real saving', max: Math.max(x.answer, x.real, 1) * 1.05, fmt: v => round(v, 1) + ' min' });
    const say = (e, word) => isNaN(e) ? '' : Math.abs(e) <= 0.05 ? `On the trips that start from a ${word} speed, your answers were close to the real saving.` : `On the trips that start from a ${word} speed, you said ${pct(Math.abs(e))} ${e < 0 ? 'less' : 'more'} than the real saving, on average.`;
    const pickLine = d.pick === 'low' ? 'You chose 30 to 40 km/h, and that is the right answer.' : d.pick === 'high' ? 'You chose 70 to 110 km/h. Most people choose this, and it is the wrong answer.' : 'You said both save about the same. They do not.';
    return `
    <div class="block"><h3>The four trips where you saw only the speeds</h3>${vsBars(d.speed.map(row), { you: 'Your answer', pub: 'The real saving' })}
      <div class="reading"><p>${say(lo, 'low')} ${say(hi, 'high')}</p><p>In the studies, people said too little for the slow trips and too much for the fast trips. A jump from 20 to 40 km/h on a 20 km trip saves 30 minutes. A jump from 100 to 130 km/h on a 100 km trip saves less than 14 minutes.</p></div></div>
    <div class="block"><h3>The choice between two changes on a 10 km road</h3><div class="reading"><p><strong>${pickLine}</strong> Going at 40 in place of 30 km/h saves 5 minutes. Going at 110 in place of 70 km/h saves only about 3 minutes, because at 70 km/h the 10 km already takes less than 9 minutes.</p></div></div>
    <div class="block"><h3>The four trips where you also saw the pace</h3>${vsBars(d.pace.map(row), { you: 'Your answer', pub: 'The real saving' })}</div>
    <div class="block"><h3>How many answers were right, yours and the published study's</h3>
      ${vsBars([
        { label: 'Only speeds, slow trip', you: this._right(d.speed.filter(x => x.kind === 'low')) / 2, pub: 0.2419, max: 1, fmt: pct, publabel: 'Peer and Gamliel' },
        { label: 'Only speeds, fast trip', you: this._right(d.speed.filter(x => x.kind === 'high')) / 2, pub: 0.1375, max: 1, fmt: pct, publabel: 'Peer and Gamliel' },
        { label: 'Pace shown, slow trip', you: this._right(d.pace.filter(x => x.kind === 'low')) / 2, pub: 0.425, max: 1, fmt: pct, publabel: 'Peer and Gamliel' },
        { label: 'Pace shown, fast trip', you: this._right(d.pace.filter(x => x.kind === 'high')) / 2, pub: 0.2802, max: 1, fmt: pct, publabel: 'Peer and Gamliel' }
      ], { you: 'Your share of right answers (2 trips in each row)', pub: 'Share of right answers in Peer and Gamliel (2013), United States sample' })}
      <div class="reading"><p>We counted your answer as right when it was within one minute, or within a tenth, of the real saving. Your bars come from two trips each, so read them as a rough picture. The published trips were in miles and were not the same trips as yours.</p>
      <p><strong>What this means for your own day.</strong> When you are already fast at something, going even faster saves you very little time. When you are slow at something, a small gain in speed saves a lot. Think of the subject where you solve 4 problems in an hour, and the subject where you solve 12. One more problem an hour in the slow subject gives you back much more time.</p></div></div>`;
  },

  guide: `
  <section><h2>What the game tested</h2>
    <p>We asked you how much time a higher speed saves. The real answer depends on the speed you start from. Time is distance divided by speed, so the same jump in speed saves a lot of time when you start slow and very little when you start fast.</p>
    <p>Most people don't judge it that way. We look at how big the jump in speed is, and we say a big jump saves a lot. Researchers call this the <b>time-saving bias</b>.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Svenson (2008)</b> asked people to choose between two changes of speed. People preferred going from 70 to 110 km/h over going from 30 to 40 km/h, although 30 to 40 saves more time on the same road.</li>
      <li><b>Peer (2010)</b> asked for the minutes saved. When the trip started from a low speed, people said less than the real saving: 8%, 15% and 24% less on three questions with 79 people, and 6% to 38% less in a second study with 139 people.</li>
      <li><b>Peer and Gamliel (2013)</b> showed only speeds to one group. For a 20 mile trip that starts at 20 miles an hour, 24% of the answers were right, and 87% of the wrong answers were too small. For a trip that starts at 50 miles an hour, 14% were right, and 57% of the wrong answers were too big.</li>
      <li>In the same study another group saw the <b>pace</b>, which is the minutes taken for every 10 miles. The right answers went up to 42.5% and 28%.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, by different groups of researchers, with people in Israel, the United States and the United Kingdom. Fuller and others (2009) asked 1,005 drivers chosen to match the UK population and found the same mistake. Eriksson and others (2015) found it in a driving simulator.</span></div>
      <div class="status-row"><b>Challenged</b><span>We found no study that failed to find it. What is not settled is which shortcut people use in their head. In Peer (2010) one question, about a cheetah running 100 metres, went the other way: people said too much.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds. This is one of the safest results in this lab.</span></div>
    </div></section>
  <section><h2>What you can do with it</h2>
    <ul>
      <li>Before you rush, work out the pace. "How many minutes does one page take me now, and how many will it take if I hurry?" The difference is what you really save.</li>
      <li>Put your effort where you are slow. That is where a little more speed gives back the most time.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Peer, E. (2010). Exploring the time-saving bias. <em>Judgment and Decision Making, 5</em>, 477–488. Read in full.</li>
      <li>Peer, E., and Gamliel, E. (2013). Pace yourself: improving time-saving judgments when increasing activity speed. <em>Judgment and Decision Making, 8</em>, 106–115. Read in full.</li>
      <li>Svenson, O. (2008). Decisions among time saving options. <em>Acta Psychologica, 127</em>, 501–509. Abstract only; the questions come from Peer's description of them.</li>
      <li>Fuller, R., and others (2009). <em>Accident Analysis and Prevention, 41</em>, 10–14. Abstract only.</li>
      <li>Eriksson, G., Patten, C., Svenson, O., and Eriksson, L. (2015). <em>Ergonomics</em>. Abstract only.</li>
      <li>The eight trips in this game are the lab's own, written in kilometres. The rule for a "right" answer is also the lab's own.</li>
    </ul></section>`
};
