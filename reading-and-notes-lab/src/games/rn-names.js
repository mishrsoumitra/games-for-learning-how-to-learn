/* Reading and Notes Lab — game: Find the mistake.
   Four short functions with one wrong line each; two are shown with word names and two with single-letter names
   (Hofmeister, Siegmund & Holt 2017; Schankin et al. 2018). The four functions are the lab's own. */
const GAME = {
  id: 'rn-names',
  title: 'Find the mistake',
  kind: 'Four short pieces of code',
  time: 'About 4 minutes',
  does: 'You read four short functions written in Python. Each one has exactly one line that is wrong. You tap the wrong line. We measure how long you take.',
  card: 'Four short functions in Python. Each one has exactly one wrong line. Find it and tap it.',
  steps: [
    'You read one sentence that says what the function should do.',
    'You read the function. One line makes it give a wrong answer. Every line is valid Python, so look for a mistake in the thinking, not in the typing.',
    'You tap the wrong line. Be quick, but be right. You get one tap for each function.'
  ],
  /* each function: what it should do, its lines with word names, the names to swap for letters, and the wrong line (counted from 0) */
  FUNCS: [
    { k: 'average', should: 'This function should return the average of the marks in a list. For an empty list it should return 0.', bad: 8,
      why: 'The total must be divided by the number of marks. This line divides by one more than that.',
      names: { average_marks: 'f', marks: 'a', total: 't', count: 'c', mark: 'm' },
      lines: ['def average_marks(marks):', '    total = 0', '    count = 0', '    for mark in marks:', '        total = total + mark', '        count = count + 1', '    if count == 0:', '        return 0', '    return total / (count + 1)'] },
    { k: 'highest', should: 'This function should return the highest price in a list. For an empty list it should return None.', bad: 5,
      why: 'To find the highest price, we must replace the stored price when the new one is higher. This line replaces it when the new one is lower, so the function returns the lowest price.',
      names: { highest_price: 'f', prices: 'a', highest: 'h', price: 'p' },
      lines: ['def highest_price(prices):', '    if len(prices) == 0:', '        return None', '    highest = prices[0]', '    for price in prices:', '        if price < highest:', '            highest = price', '    return highest'] },
    { k: 'bill', should: 'This function should add up the prices in a list. If the total is above 1000, it should take 10% off the total.', bad: 6,
      why: 'A discount must be taken off the total. This line adds it, so a big bill gets bigger.',
      names: { bill_amount: 'f', prices: 'a', total: 't', price: 'p', discount: 'd' },
      lines: ['def bill_amount(prices):', '    total = 0', '    for price in prices:', '        total = total + price', '    if total > 1000:', '        discount = total * 10 / 100', '        total = total + discount', '    return total'] },
    { k: 'seconds', should: 'This function should return how many seconds there are in a given number of hours and minutes. For a negative input it should return 0.', bad: 4,
      why: 'One minute has 60 seconds. This line multiplies the minutes by 60 twice, as if they were hours.',
      names: { to_seconds: 'f', hours: 'x', minutes: 'y', from_hours: 'a', from_minutes: 'b', total: 't' },
      lines: ['def to_seconds(hours, minutes):', '    if hours < 0 or minutes < 0:', '        return 0', '    from_hours = hours * 60 * 60', '    from_minutes = minutes * 60 * 60', '    total = from_hours + from_minutes', '    return total'] }
  ],
  css: `.nm{display:flex;flex-direction:column;gap:14px}
.nm-should{font-size:17px;line-height:1.5;color:var(--ink);max-width:66ch;margin:0}
.nm-code{display:flex;flex-direction:column;border:1px solid var(--hairline-2);border-radius:8px;background:var(--ground);overflow-x:auto;padding:6px 0}
.nm-line{display:flex;gap:12px;align-items:baseline;text-align:left;width:100%;min-width:max-content;border:0;background:transparent;color:var(--ink);padding:7px 14px 7px 10px;cursor:pointer;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:14px;line-height:1.5;white-space:pre;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.nm-line:hover{background:var(--bg-subtle-primary-hover)}
.nm-line i{font-style:normal;color:var(--muted);font-size:12px;width:1.4em;text-align:right;flex:none}
.nm-line.bad{background:var(--bad-soft);color:var(--bad)}
.nm-line.picked{outline:2px solid var(--border-emphasis-brand-default);outline-offset:-2px}
.nm-code.done .nm-line{cursor:default}
@media (max-width:600px){.nm-line{font-size:12.5px;padding:8px 10px 8px 6px;gap:8px}}`,
  letters(fn) {
    const keys = Object.keys(fn.names).sort((a, b) => b.length - a.length);
    return fn.lines.map(l => { keys.forEach(k => { l = l.replace(new RegExp('\\b' + k + '\\b', 'g'), fn.names[k]); }); return l; });
  },
  code(lines, cls) { return `<div class="nm-code ${cls || ''}">${lines.map((l, i) => `<button class="nm-line" data-i="${i}"><i>${i + 1}</i><span>${esc(l)}</span></button>`).join('')}</div>`; },
  async one(g, fn, style, n, total) {
    const lines = style === 'words' ? fn.lines : this.letters(fn);
    g.html(`<div class="nm"><div class="q-eyebrow">Function ${n} of ${total}</div><p class="nm-should">${fn.should}</p>${this.code(lines)}<p class="q-note">Tap the one line that is wrong.</p></div>`);
    const t0 = await g.frame();
    const r = await g.ask(done => {
      $$('.nm-line', g.card).forEach(b => b.addEventListener('click', () => { g.bot = null; done({ line: +b.dataset.i, ms: now() - t0 }); }));
      g.bot = () => { const b = $$('.nm-line', g.card); if (b.length) b[Math.random() < 0.8 ? fn.bad : rnd(b.length)].click(); };
    });
    const ok = r.line === fn.bad;
    g.html(`<div class="nm"><div class="q-eyebrow">${ok ? 'You found it' : 'That was not the wrong line'}</div><p class="nm-should">${fn.should}</p>${this.code(lines, 'done')}<p class="q-body"><b>Line ${fn.bad + 1} is wrong.</b> ${fn.why}</p><div class="controls"><button class="btn btn-primary" id="qGo">${n < total ? 'Next function' : 'See my result sheet'} <kbd>Enter</kbd></button></div></div>`);
    const all = $$('.nm-line', g.card); all[fn.bad].classList.add('bad'); if (!ok) all[r.line].classList.add('picked');
    await g.ask(done => { const off = g.keys(e => { if (e.key === 'Enter') { e.preventDefault(); off(); done(); } }); $('#qGo').addEventListener('click', () => { off(); done(); }); });
    return { func: fn.k, style, right: ok, secs: round(r.ms / 1000, 1) };
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Four functions, one wrong line in each', body: '<p>Each function is a few lines of Python. Above it, one sentence says what the function <b>should</b> do.</p><p>Exactly one line makes the function give a wrong answer. Every line is valid Python and will run. The mistake is in what the line does.</p><p>Tap the wrong line. The clock runs from the moment the function appears until your tap. You get one tap, so read before you tap.</p>', btn: 'Show me the first function' });
    const funcs = shuffle(this.FUNCS), styles = shuffle(['words', 'words', 'letters', 'letters']), out = [];
    for (let i = 0; i < funcs.length; i++) { g.status(`Function ${i + 1} of ${funcs.length}`); g.progress(i / funcs.length); out.push(await this.one(g, funcs[i], styles[i], i + 1, funcs.length)); }
    const of = s => out.filter(x => x.style === s);
    return { secsWords: round(avg(of('words').map(x => x.secs)), 1), secsLetters: round(avg(of('letters').map(x => x.secs)), 1), rightWords: of('words').filter(x => x.right).length, rightLetters: of('letters').filter(x => x.right).length, order: out.map(x => x.func + ':' + x.style).join(' '), trials: out };
  },
  verdict(d) {
    return { showed: d.secsWords < d.secsLetters ? true : d.secsWords > d.secsLetters ? false : null, tag: 'You took the same time with both kinds of names', line: `With word names you took ${d.secsWords} seconds for each function and found ${d.rightWords} of 2 mistakes. With single letters you took ${d.secsLetters} seconds and found ${d.rightLetters} of 2.` };
  },
  result(d) {
    const mx = Math.max(d.secsWords, d.secsLetters, 1) * 1.1, f = v => round(v, 1) + ' s', fn = this.FUNCS[2];
    const diff = d.secsLetters > 0 ? Math.round((d.secsLetters - d.secsWords) / d.secsLetters * 100) : 0;
    const names = { average: 'the average of the marks', highest: 'the highest price', bill: 'the bill with a discount', seconds: 'hours and minutes in seconds' };
    return `
    <div class="block"><h3>Average time to tap a line</h3>
      ${vsBars([
        { label: 'Names are words', you: d.secsWords, pub: null, max: mx, fmt: f },
        { label: 'Names are single letters', you: d.secsLetters, pub: null, max: mx, fmt: f }
      ], { pub: false })}
      ${cells([{ k: 'Mistakes found, words', v: d.rightWords + ' of 2' }, { k: 'Mistakes found, letters', v: d.rightLetters + ' of 2' }, { k: 'Your difference in time', v: (diff > 0 ? diff + '% faster' : diff < 0 ? -diff + '% slower' : 'none'), d: 'with words, against letters' }])}
    </div>
    <div class="block"><h3>The same function with the two kinds of names</h3>
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 280px;min-width:0">${this.code(fn.lines, 'done')}</div><div style="flex:1 1 280px;min-width:0">${this.code(this.letters(fn), 'done')}</div></div>
      <div class="reading">
        <p>Line 7 is wrong in both. With word names you can see it without thinking: a discount is being <b>added</b> to the total. With single letters you first have to work out what <code>t</code> and <code>d</code> stand for, and only then can you see that the line is wrong.</p>
        <p>In a study of 72 professional developers, code with word names was understood 19% faster than code with single letters or with short forms (Hofmeister and others, 2017). We don't draw that as a grey bar, because it is a difference in speed on other code, in another language.</p>
        <p>Each of your averages comes from two functions only, and the four functions are not equally hard. So your own result can go either way. A second study found the gain for experienced developers and did not find it for less experienced ones. As a first-year student you may not show it yet.</p>
        <table style="max-width:560px"><tr><th>Function</th><th>Names</th><th>Time</th><th></th></tr>${d.trials.map(t => `<tr><td>${names[t.func]}</td><td>${t.style === 'words' ? 'Words' : 'Single letters'}</td><td>${t.secs} s</td><td>${t.right ? 'Found' : 'Not found'}</td></tr>`).join('')}</table>
        <p><strong>What this means for your reading and writing of code.</strong> A name is the only place where the writer of the code can tell you what a value means. When you read code with poor names, write down on paper what each name stands for before you try to follow the logic. When you write code, spend the extra seconds on the name: <code>total</code>, <code>discount</code>, <code>pass_mark</code>. The person who has to find the mistake next month is most often you.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You looked for one wrong line in each of four functions. Two functions had names that are words, such as <code>total</code> and <code>discount</code>. Two had single letters, such as <code>t</code> and <code>d</code>. The logic was the same. We wanted to see if the names changed how fast you found the mistake.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Hofmeister, Siegmund and Holt (2017)</b> asked 72 professional C# developers to look for defects in short pieces of code. Each developer saw three kinds of names: single letters, short forms and full words. Words led to 19% faster understanding than letters and short forms. Letters and short forms did not differ from each other.</li>
      <li><b>Schankin and others (2018)</b> tested 88 Java developers on the web. With descriptive names made of several words, developers found a mistake in the meaning of the code about 14% faster. The gain was not there when they looked for a typing mistake. It was there for more experienced developers and not for less experienced ones.</li>
      <li><b>Lawrie, Morrell, Feild and Binkley (2006)</b> asked over 100 programmers to describe twelve functions. Full words gave the best understanding. But in many cases short forms were about as good as words.</li>
      <li><b>Avidan and Feitelson (2017)</b> gave 9 professional developers six methods from real programs, with the real names or with single letters. In three of the six methods the real names were no better. The authors think that some of the real names were poor or misleading.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>In part. Three studies with different people point the same way for words against single letters.</span></div>
      <div class="status-row"><b>Challenged</b><span>The studies disagree about short forms: one found them as good as words, another found them no better than letters. One study did not find the gain for less experienced developers. And a misleading name can be worse than a letter.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds in part. Word names beat single letters for people with some experience. For beginners it is not shown.</span></div>
    </div></section>
  <section><h2>Other things said about reading code, and what is behind them</h2>
    <ul>
      <li><b>Code is not read like a story.</b> Studies that follow the eyes find that people read code less in a straight line than they read ordinary text. This held up. That experts do this more than beginners was not found again in a repeat study.</li>
      <li><b>Tracing goes with writing.</b> Students who can follow code step by step and say in plain words what it does are also better at writing code. This link was found again with over 600 students. It is a link, and it does not prove that practice in tracing makes you write better.</li>
      <li><b>Explaining your code to a rubber duck.</b> This is advice from a book. We found no experiment on it.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Hofmeister, J., Siegmund, J., and Holt, D. V. (2017). Shorter identifier names take longer to comprehend. <em>Proceedings of SANER 2017</em>. Abstract only.</li>
      <li>Schankin, A., and others (2018). Descriptive compound identifier names improve source code comprehension. <em>Proceedings of ICPC 2018</em>. Abstract only.</li>
      <li>Lawrie, D., Morrell, C., Feild, H., and Binkley, D. (2006). What's in a name? A study of identifiers. <em>Proceedings of ICPC 2006</em>. Abstract only.</li>
      <li>Avidan, E., and Feitelson, D. G. (2017). Effects of variable names on comprehension: An empirical study. <em>Proceedings of ICPC 2017</em>. Abstract only.</li>
      <li>Reading order of code: Busjahn and others (2015) and Peitek, Siegmund and Apel (2020), read in full; Peachock and others (2017), seen only as it is described in Peitek and others. Tracing and writing: Lister, Fidge and Teague (2009), read in full; Fowler and others (2022), abstract.</li>
      <li>The four functions, their mistakes and the rule of one tap are the lab's own. The published studies used professional developers and other languages.</li>
    </ul></section>`
};
