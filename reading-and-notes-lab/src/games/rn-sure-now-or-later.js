/* Reading and Notes Lab — game: How sure are you?
   A judgment of your own memory made straight after study against the same judgment made after a gap
   (Nelson & Dunlosky 1991; Dunlosky & Nelson 1992; Rhodes & Tauber 2011). The word pairs are the lab's own. */
const GAME = {
  id: 'rn-sure-now-or-later',
  title: 'How sure are you?',
  kind: 'Learn word pairs and predict your memory',
  time: 'About 6 minutes',
  needs: 'A keyboard helps',
  does: 'You learn twenty pairs of words. For each pair you say how sure you are that you will remember it a few minutes later. Then you take the test and see how good your predictions were.',
  card: 'Learn twenty pairs of words. For each pair, say how sure you are that you will remember it. Then take the test and see how good your predictions were.',
  steps: [
    'A pair of words, such as "candle – river", stays on the screen for four seconds.',
    'For every pair you are shown the first word alone, and you say how sure you are that you will recall the second word in a few minutes. You answer from 0 to 100.',
    'At the end you see each first word and you type the second word.'
  ],
  SHOW: 4,
  PAIRS: [['candle', 'river'], ['ladder', 'cloud'], ['bucket', 'tiger'], ['pencil', 'bridge'], ['mirror', 'onion'], ['carpet', 'whistle'], ['button', 'ocean'], ['hammer', 'pillow'], ['basket', 'planet'], ['saddle', 'violin'], ['curtain', 'pepper'], ['needle', 'castle'], ['bottle', 'meadow'], ['wallet', 'thunder'], ['pillar', 'parrot'], ['kettle', 'desert'], ['anchor', 'garlic'], ['blanket', 'compass'], ['ribbon', 'tunnel'], ['helmet', 'orchard']],
  css: `.pair{display:flex;flex-direction:column;align-items:center;gap:14px;padding:18px 0}
.pair-words{font-size:clamp(30px,8cqw,52px);line-height:1.15;font-weight:550;text-align:center}
.pair-words small{display:block;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:550;margin-bottom:10px}
.pair-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%}
.pair-row input{font:inherit;font-size:20px;min-height:48px;padding:8px 16px;border:1px solid var(--hairline-2);border-radius:8px;background:var(--ground);color:var(--ink);outline:0;width:min(100%,260px)}
.pair-row input:focus{border-color:var(--border-emphasis-brand-default);outline:2px solid var(--border-subtle-brand-default)}`,
  norm(w) { return String(w).toLowerCase().replace(/[^a-z]/g, ''); },
  /* one letter wrong, missing or extra still counts, for words of five letters or more */
  near(a, b) {
    if (a === b) return true;
    if (b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, miss = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++miss > 1) return false;
      if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
    }
    return miss + (a.length - i) + (b.length - j) <= 1;
  },
  /* gamma: over every two pairs with different ratings and different results, how often the higher rating went with the recalled pair */
  gamma(items) {
    let c = 0, d = 0;
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j];
      if (a.rating === b.rating || a.right === b.right) continue;
      if ((a.rating > b.rating) === (a.right > b.right)) c++; else d++;
    }
    return c + d ? (c - d) / (c + d) : null;
  },
  async rate(g, cue, label) {
    const r = await g.choose({ eyebrow: label, title: `${cue} – ?`, body: '<p>How sure are you that you will recall the second word a few minutes from now?</p>', row: true, options: [{ label: '0', sub: 'I will not', value: 0 }, { label: '20', value: 20 }, { label: '40', value: 40 }, { label: '60', value: 60 }, { label: '80', value: 80 }, { label: '100', sub: 'I surely will', value: 100 }] });
    return r.value;
  },
  async test(g, cue, target, label) {
    g.html(`<div class="pair"><div class="q-eyebrow">${label}</div><div class="pair-words"><small>Type the second word</small>${cue} – ?</div><div class="pair-row"><input id="pairIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="The second word"><button class="btn btn-primary" id="pairGo" type="button">OK <kbd>Enter</kbd></button><button class="btn" id="pairSkip" type="button">I don't know</button></div></div>`);
    const inp = $('#pairIn'); inp.focus();
    return g.ask(done => {
      const fin = v => { off(); g.bot = null; done(v); };
      const off = g.keys(e => { if (e.key === 'Enter') { e.preventDefault(); fin(inp.value); } });
      $('#pairGo').addEventListener('click', () => fin(inp.value));
      $('#pairSkip').addEventListener('click', () => fin(''));
      g.bot = () => { inp.value = Math.random() < 0.5 ? target : ''; fin(inp.value); };
    });
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Twenty pairs of words', body: `<p>You will see pairs such as <b>candle – river</b>. Each pair stays for ${this.SHOW} seconds. Learn it so that when you see <b>candle</b>, you can say <b>river</b>.</p><p>For every pair we will also show you the first word alone and ask: how sure are you that you will recall the second word a few minutes from now? Answer from 0 to 100. Use the whole range. Some pairs will feel safe and some will not.</p><p>For some pairs this question comes straight away. For the others it comes after you have seen all the pairs.</p>`, btn: 'Show me the first pair' });
    const pairs = shuffle(this.PAIRS).map((p, i) => ({ cue: p[0], target: p[1], when: i < this.PAIRS.length / 2 ? 'now' : 'later' }));
    const study = shuffle(pairs);
    g.status('Learn the pairs');
    for (let i = 0; i < study.length; i++) {
      const p = study[i]; g.progress(i / study.length * 0.5);
      g.html(`<div class="pair"><div class="q-eyebrow">Pair ${i + 1} of ${study.length}</div><div class="pair-words">${p.cue} – ${p.target}</div></div>`);
      await g.wait(this.SHOW * 1000);
      if (p.when === 'now') p.rating = await this.rate(g, p.cue, `Pair ${i + 1} of ${study.length} · how sure are you?`);
    }
    g.status('How sure are you?');
    await g.say({ eyebrow: 'You have seen all twenty pairs', title: 'Now the pairs that you have not rated yet', body: '<p>You will see the first word of each of those pairs. Say how sure you are that you will recall the second word in the test, which comes next.</p>', btn: 'Go on' });
    const later = shuffle(pairs.filter(p => p.when === 'later'));
    for (let i = 0; i < later.length; i++) { g.progress(0.5 + i / later.length * 0.15); later[i].rating = await this.rate(g, later[i].cue, `Pair ${i + 1} of ${later.length} · how sure are you?`); }
    g.status('The test');
    await g.say({ eyebrow: 'The test', title: 'Type the second word of each pair', body: '<p>You see the first word. Type the second word and press Enter. A small spelling mistake is fine. If you don\'t know, press "I don\'t know".</p>', btn: 'Start the test' });
    const order = shuffle(pairs);
    for (let i = 0; i < order.length; i++) {
      const p = order[i]; g.progress(0.65 + i / order.length * 0.35);
      const said = await this.test(g, p.cue, p.target, `Word ${i + 1} of ${order.length}`);
      p.right = this.near(this.norm(said), this.norm(p.target)) ? 1 : 0;
    }
    const sum = kind => {
      const it = pairs.filter(p => p.when === kind), hi = it.filter(p => p.rating >= 60), lo = it.filter(p => p.rating <= 40), gm = this.gamma(it);
      return { recalled: it.filter(p => p.right).length, meanRating: Math.round(avg(it.map(p => p.rating))), sureCount: hi.length, sureRecalled: hi.filter(p => p.right).length, unsureCount: lo.length, unsureRecalled: lo.filter(p => p.right).length, gamma: gm == null ? 'none' : round(gm, 2) };
    };
    return { now: sum('now'), later: sum('later'), pairs: pairs.map(p => `${p.cue}-${p.target}:${p.when}:${p.rating}:${p.right}`) };
  },
  verdict(d) {
    const a = d.now.gamma, b = d.later.gamma;
    if (a === 'none' || b === 'none') return { showed: null, tag: 'There was too little to compare this time', line: `You recalled ${d.now.recalled + d.later.recalled} of 20 pairs. Your ratings or your results were all the same in one half, so the two kinds of prediction can't be compared.` };
    return { showed: b > a, line: `Your predictions made straight away scored ${a} for accuracy. Your predictions made later scored ${b}. The best possible score is 1.` };
  },
  result(d) {
    const pc = v => Math.round(v * 100) + '%', sh = (a, n) => n ? a / n : NaN, gm = v => v === 'none' ? 'can\'t be worked out' : v;
    return `
    <div class="block"><h3>The share of the pairs you recalled, by how sure you were</h3>
      ${vsBars([
        { label: `Rated at once, 60 or more (${d.now.sureCount} pairs)`, you: sh(d.now.sureRecalled, d.now.sureCount), pub: null, max: 1, fmt: pc },
        { label: `Rated at once, 40 or less (${d.now.unsureCount} pairs)`, you: sh(d.now.unsureRecalled, d.now.unsureCount), pub: null, max: 1, fmt: pc },
        { label: `Rated later, 60 or more (${d.later.sureCount} pairs)`, you: sh(d.later.sureRecalled, d.later.sureCount), pub: null, max: 1, fmt: pc },
        { label: `Rated later, 40 or less (${d.later.unsureCount} pairs)`, you: sh(d.later.unsureRecalled, d.later.unsureCount), pub: null, max: 1, fmt: pc }
      ], { pub: false })}
    </div>
    <div class="block"><h3>How well your predictions matched the test</h3>
      ${cells([
        { k: 'Rated at once', v: gm(d.now.gamma), d: `You recalled ${d.now.recalled} of 10. Your average rating was ${d.now.meanRating}.` },
        { k: 'Rated later', v: gm(d.later.gamma), d: `You recalled ${d.later.recalled} of 10. Your average rating was ${d.later.meanRating}.` }
      ])}
      <div class="reading">
        <p>Good predictions give two bars that are far apart: you recall most of the pairs you were sure of, and few of the pairs you were not sure of. Look at the top two bars, and then at the bottom two.</p>
        <p>The number in each box is the accuracy score. We take every two pairs to which you gave different ratings, where you recalled one and not the other. The score is +1 when the pair with the higher rating was always the one you recalled. It is 0 when your ratings told you nothing, and below 0 when they pointed the wrong way. Researchers call this score gamma.</p>
        <p>When you rate a pair straight after you have seen it, the second word is still in your head. So every pair feels safe, and the rating can't tell you which pairs will be gone in five minutes. When you rate after a gap, you have to pull the second word out of your memory. If it comes, you will most likely get it in the test. If it does not come, you know that too.</p>
        <p><strong>What this means for your studying.</strong> Don't ask "do I know this?" while the page is open in front of you. It always feels like yes. Close the book, do something else for some time, and then ask yourself the question with the answer covered. What you can't produce then is what you study next.</p>
        <p>The studies have no bar here, because they report the gain as one figure across many experiments (see the Guide). With only ten pairs in each half, one result from one person can go either way.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You predicted your own memory for twenty pairs of words. For ten pairs you made the prediction straight after you saw the pair. For the other ten you made it after a gap, when all the pairs had gone by. We wanted to see which predictions were closer to what happened in the test.</p>
    <p>Researchers call such a prediction a <b>judgment of learning</b>.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Nelson and Dunlosky (1991)</b> first reported that predictions made after a gap are far more accurate than predictions made at once.</li>
      <li><b>Dunlosky and Nelson (1992)</b> found it again, and all 45 people in the study showed it. They also found the condition for it: you must see the first word alone when you predict. When both words of the pair were shown, the gain was weak or absent.</li>
      <li><b>Rhodes and Tauber (2011)</b> put together 112 comparisons from 4,554 people. Predictions made after a gap were more accurate by 0.93 of the usual spread between people. That is a large gain. In a class of 100, it is like moving from rank 50 to about rank 18.</li>
      <li>The same summary looked at memory itself, over 98 comparisons from 3,807 people. Making the prediction later helped memory only a little (0.08).</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. It is one of the most repeated results about how people judge their own learning: more than a hundred comparisons point the same way.</span></div>
      <div class="status-row"><b>Challenged</b><span>Not the result. Researchers still argue about the reason for it. And it works only when the answer is hidden while you judge.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up. You judge your own learning much better after a gap, with the answer covered.</span></div>
    </div></section>
  <section><h2>Other ways in which the feeling of knowing goes wrong</h2>
    <ul>
      <li><b>Reading again feels better than testing yourself.</b> In Roediger and Karpicke (2006), students who read a passage four times rated their future memory 4.8 out of 7, and one week later they recalled 40% of it. Students who read it once and then tested themselves three times rated it 4.0, and they recalled 61%.</li>
      <li><b>Studying one topic at a stretch feels better than mixing topics.</b> In Kornell and Bjork (2008), 78% of people learned painters' styles better when the paintings were mixed, and 78% said that seeing one painter at a stretch was as good or better.</li>
      <li><b>A smooth lecturer feels better.</b> In two studies, students who watched a fluent lecturer expected to remember more than students who watched a halting one. Their test scores did not differ.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Rhodes, M. G., and Tauber, S. K. (2011). The influence of delaying judgments of learning on metacognitive accuracy: A meta-analytic review. <em>Psychological Bulletin, 137</em>(1), 131–148. Abstract only.</li>
      <li>Dunlosky, J., and Nelson, T. O. (1992). Importance of the kind of cue for judgments of learning (JOL) and the delayed-JOL effect. <em>Memory and Cognition, 20</em>, 374–380. Abstract only.</li>
      <li>Nelson, T. O., and Dunlosky, J. (1991). <em>Psychological Science, 2</em>(4), 267–270. Not opened.</li>
      <li>Roediger, H. L., and Karpicke, J. D. (2006). <em>Psychological Science, 17</em>, 249–255. Read in full. Kornell, N., and Bjork, R. A. (2008). <em>Psychological Science, 19</em>, 585–592. Read in full.</li>
      <li>The smooth lecturer: Carpenter and others (2013), <em>Psychonomic Bulletin and Review</em>; Toftness and others (2018), <em>Metacognition and Learning</em>. Abstracts only.</li>
      <li>The twenty pairs, the four seconds for each pair, the six steps of the rating, and the split at "60 or more" and "40 or less" are the lab's own. The rank in a class of 100 is our own conversion of 0.93. A typed word with one wrong letter is counted as right when the word has five letters or more.</li>
    </ul></section>`
};
