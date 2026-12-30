/* Reading and Notes Lab — game: Twenty words.
   A quick drawing of a word against writing the word again and again
   (Wammes, Meade & Fernandes 2016; Huff, Namias & Poe 2024; Jalava, Wammes & Cheng 2023).
   The word list and the timing are the lab's own. */
const GAME = {
  id: 'rn-draw-or-write',
  title: 'Twenty words',
  kind: 'Draw or write, then recall',
  time: 'About 7 minutes',
  needs: 'A finger or a mouse',
  does: 'Twenty words come one at a time. For some you make a quick drawing, and for the others you write the word again and again. At the end you type every word you can remember.',
  card: 'Twenty words come one at a time. You draw some and write the others. At the end you type every word you can remember.',
  steps: [
    'A word comes with the instruction DRAW or WRITE. You have 12 seconds for each word.',
    'DRAW: make a quick drawing of the thing with your finger or the mouse. It does not have to be good. Keep adding to it until the time is over.',
    'WRITE: type the word again and again until the time is over.',
    'After a short job with sums, you type all the words you remember, in any order.'
  ],
  SECS: 12, SUMS: 45, RECALL: 90,
  WORDS: ['apple', 'bicycle', 'candle', 'kite', 'ladder', 'umbrella', 'bucket', 'guitar', 'key', 'spoon', 'clock', 'chair', 'shoe', 'fish', 'tree', 'bottle', 'scissors', 'drum', 'bridge', 'lamp'],
  css: `.dw{display:flex;flex-direction:column;align-items:center;gap:12px}
.dw-cue{font-size:13px;letter-spacing:.16em;font-weight:650;text-transform:uppercase;padding:4px 10px;border-radius:4px}
.dw-cue.is-draw{background:var(--accent-soft);color:var(--accent-ink)} .dw-cue.is-write{background:var(--accent-2-soft);color:var(--accent-2)}
.dw-word{font-size:clamp(34px,9cqw,56px);line-height:1.1;font-weight:550}
.dw-pad{width:min(100%,460px);height:230px;border:1.5px solid var(--hairline-2);border-radius:12px;background:var(--ground);touch-action:none;cursor:crosshair;display:block}
.dw-type{width:min(100%,460px);height:230px;font-family:var(--font-family);font-size:20px;line-height:1.5;padding:12px 16px;border:1.5px solid var(--hairline-2);border-radius:12px;background:var(--ground);color:var(--ink);outline:0;resize:none}
.dw-type:focus{border-color:var(--border-emphasis-brand-default)}
.dw .timebar{width:min(100%,460px)}
.dw-words{display:flex;flex-wrap:wrap;gap:6px}
.dw-words span{font-size:13px;padding:3px 8px;border-radius:4px;background:var(--surface-2);color:var(--muted)}
.dw-words span.got{background:var(--good-soft);color:var(--good);font-weight:550}`,
  norm(w) { return String(w).toLowerCase().replace(/[^a-z]/g, '').replace(/s$/, ''); },
  async trial(g, word, kind, n, total) {
    g.html(`<div class="dw"><div class="q-eyebrow">Word ${n} of ${total}</div><div class="dw-cue is-${kind}">${kind === 'draw' ? 'Draw it' : 'Write it again and again'}</div><div class="dw-word">${word}</div>
      ${kind === 'draw' ? '<canvas class="dw-pad" id="dwPad" aria-label="Draw here"></canvas>' : `<textarea class="dw-type" id="dwType" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${word} ${word} ${word} …"></textarea>`}
      <div class="timebar"><i id="dwBar"></i></div></div>`);
    const bar = $('#dwBar'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${this.SECS * 1000}ms linear`; bar.style.width = '0%';
    let used = 0;
    if (kind === 'draw') {
      const cv = $('#dwPad'), dpr = window.devicePixelRatio || 1, box = cv.getBoundingClientRect();
      cv.width = Math.round(box.width * dpr); cv.height = Math.round(box.height * dpr);
      const cx = cv.getContext('2d'); cx.scale(dpr, dpr); cx.lineWidth = 3; cx.lineCap = 'round'; cx.lineJoin = 'round';
      cx.strokeStyle = getComputedStyle(cv).color || '#888';
      let down = false;
      const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.addEventListener('pointerdown', e => { e.preventDefault(); down = true; used++; const p = at(e); cx.beginPath(); cx.moveTo(p[0], p[1]); cx.lineTo(p[0] + 0.1, p[1] + 0.1); cx.stroke(); try { cv.setPointerCapture(e.pointerId); } catch (err) { } });
      cv.addEventListener('pointermove', e => { if (!down) return; e.preventDefault(); const p = at(e); cx.lineTo(p[0], p[1]); cx.stroke(); });
      const up = () => { down = false; };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', up);
    } else { const t = $('#dwType'); t.focus(); t.addEventListener('input', () => { used = t.value.trim().length; }); }
    g.bot = () => { used = 1; };   /* the test bot cannot draw or type here, so it only marks the word as done */
    await g.wait(this.SECS * 1000);
    g.bot = null;
    return used > 0;
  },
  async sums(g, secs, label) {
    g.pad({ left: 'Right', right: 'Wrong', bar: true });
    const bar = $('#rtBarI'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${secs * 1000}ms linear`; bar.style.width = '0%';
    const end = g.wait(secs * 1000).then(() => null);
    for (;;) {
      const a = 3 + rnd(7), b = 3 + rnd(7), ok = Math.random() < 0.5, shown = ok ? a + b : a + b + pick([-2, -1, 1, 2]);
      g.show(label, `<span style="font-size:.6em">${a} + ${b} = ${shown}</span>`); g.expect = ok ? 'L' : 'R';
      const r = await Promise.race([g.ask(done => { g._padHit = side => { g._padHit = null; done({ side }); }; }), end]);
      if (!r) break;
      g.feedback(r.side === g.expect ? '' : 'That one was not right', r.side === g.expect ? '' : 'bad');
    }
    g._padHit = null; g.expect = null;
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Draw some words, write the others', body: `<p>Twenty words will come one at a time. Each word is the name of a thing. You have ${this.SECS} seconds for each.</p><ul><li><b>Draw it:</b> make a quick drawing of the thing in the box, with your finger or the mouse. A rough drawing is fine. Keep adding details until the time is over.</li><li><b>Write it again and again:</b> type the word, then a space, then the word again, until the time is over.</li></ul><p>Later you will be asked for all twenty words.</p>`, btn: 'Start' });
    const words = shuffle(this.WORDS), kinds = shuffle(words.map((_, i) => i < words.length / 2 ? 'draw' : 'write'));
    let skipped = 0;
    g.status('Twenty words');
    for (let i = 0; i < words.length; i++) {
      g.progress(i / words.length * 0.7);
      const did = await this.trial(g, words[i], kinds[i], i + 1, words.length);
      if (!did) skipped++;
      g.html('<div class="dw"><div class="dw-word">&nbsp;</div></div>'); await g.wait(500);
    }
    g.status('Check the sums'); g.progress(0.72);
    await g.say({ eyebrow: `${this.SUMS} seconds`, title: 'Now check some additions', body: `<p>For ${this.SUMS} seconds you will see small additions. Press <b>Right</b> when the answer shown is correct, and <b>Wrong</b> when it is not.</p>`, btn: 'Start' });
    await this.sums(g, this.SUMS, 'Is the answer right?');
    g.status('Type the words you remember'); g.progress(0.85);
    g.expectText = shuffle(words).slice(0, 4 + rnd(8)).join('\n');
    const w = await g.write({ eyebrow: 'The last part', title: 'Type every word you can remember', body: `<p>Type all the words you drew and all the words you wrote, in any order. Put one word on each line. You have ${this.RECALL} seconds.</p>`, secs: this.RECALL, rows: 8, caps: 'off', placeholder: 'One word on each line', btn: 'I can\'t remember any more' });
    g.expectText = null;
    const said = new Set(w.text.split(/[\s,;]+/).map(x => this.norm(x)).filter(Boolean));
    const got = words.filter(x => said.has(this.norm(x)));
    const drawn = words.filter((_, i) => kinds[i] === 'draw'), written = words.filter((_, i) => kinds[i] === 'write');
    return { drawnRecalled: drawn.filter(x => got.includes(x)).length, writtenRecalled: written.filter(x => got.includes(x)).length, drawnWords: drawn.join(' '), writtenWords: written.join(' '), recalledWords: got.join(' '), wordsLeftEmpty: skipped };
  },
  verdict(d) {
    return { showed: d.drawnRecalled > d.writtenRecalled, line: `You recalled ${d.drawnRecalled} of the 10 words you drew, and ${d.writtenRecalled} of the 10 words you wrote.` };
  },
  result(d) {
    const pc = v => Math.round(v * 100) + '%', got = new Set(d.recalledWords.split(' ').filter(Boolean));
    const chips = s => `<div class="dw-words">${s.split(' ').filter(Boolean).map(x => `<span class="${got.has(x) ? 'got' : ''}">${x}</span>`).join('')}</div>`;
    return `
    <div class="block"><h3>The share of the words you recalled</h3>
      ${vsBars([
        { label: 'Words you drew', you: d.drawnRecalled / 10, pub: 0.57, max: 1, fmt: pc },
        { label: 'Words you wrote', you: d.writtenRecalled / 10, pub: 0.16, max: 1, fmt: pc }
      ], { pub: 'Huff, Namias and Poe (2024), 33 students, drawn and written words mixed in one list' })}
    </div>
    <div class="block"><h3>The words you drew. The ones you recalled are in green.</h3>${chips(d.drawnWords)}</div>
    <div class="block"><h3>The words you wrote. The ones you recalled are in green.</h3>${chips(d.writtenWords)}
      <div class="reading">
        <p>${d.wordsLeftEmpty ? `You left the box empty for ${d.wordsLeftEmpty} of the 20 words, so the comparison is weaker this time. ` : ''}Which words you drew and which you wrote was decided by chance, and both kinds got the same ${this.SECS} seconds.</p>
        <p>To draw a bucket you have to think about what a bucket looks like, decide what to put on the page, move your hand, and look at the picture you made. That is four different kinds of work on one word. When you write "bucket bucket bucket", your hand moves and your mind can be somewhere else.</p>
        <p><strong>What this means for your studying.</strong> Copying a line again and again is the weakest way to spend ten minutes. When a new term can be pictured, sketch it: the parts of a cell, a circuit, a stack and a queue, the forces on a block. A rough sketch that takes twenty seconds is enough.</p>
        <p>Be careful about how far this goes. The big effect is for lists of single words, and writing a word again and again is a very weak method to beat. In a real biology course, students got 0.40 of the quiz questions right for the terms they had drawn and 0.38 for the terms they had copied, and on the final exam there was no difference.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You drew ten words and you wrote ten words again and again. Each word got the same time. Then you recalled as many as you could. We wanted to see if a quick drawing makes a word easier to recall than writing it out.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Wammes, Meade and Fernandes (2016)</b> ran seven experiments. In the first three, each person drew some words and wrote the others, with 40 seconds for each word. 26 of 30 people, 20 of 25 people and 43 of 49 people recalled more of the words they had drawn.</li>
      <li>Drawing also beat listing the features of the thing, forming a picture of it in the mind, and looking at a picture of it. It still worked with only 4 seconds for each word.</li>
      <li><b>Huff, Namias and Poe (2024)</b>, at a different university, found the same. With drawn and written words mixed in one list, 33 students recalled .57 of the drawn words and .16 of the written ones. When one group only drew and another group only wrote, it was .45 against .27. Two days later, the drawn words were still recognised better (.91 against .56).</li>
      <li>The same team notes that in a mixed list, part of the gap comes from the written words doing worse than they would alone.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. Many times in the laboratory that found it, twice by a laboratory with no link to it, and in two experiments whose plan was written down in advance. It was also found in older adults.</span></div>
      <div class="status-row"><b>Challenged</b><span>In a real course it almost went away. Jalava, Wammes and Cheng (2023) had 144 biology students draw some terms and copy others. On quizzes one and three weeks later, the drawn terms scored 0.40 and the copied terms 0.38. On the final exam after 13 weeks it was .77 against .79, which is no difference. Also, every study compares drawing with writing the word again and again, and that is a very weak method.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up in the laboratory, for lists of words. As a way to study for a course it holds only in part: the gain was tiny in the one classroom test.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Wammes, J. D., Meade, M. E., and Fernandes, M. A. (2016). The drawing effect: Evidence for reliable and robust memory benefits in free recall. <em>Quarterly Journal of Experimental Psychology, 69</em>(9), 1752–1776. Read in full. Its average scores are in figures, so only the counts of people were taken.</li>
      <li>Huff, M. J., Namias, J. M., and Poe, P. (2024). <em>Memory and Cognition, 52</em>(6), 1408–1421. Read in full.</li>
      <li>Jalava, S. T., Wammes, J. D., and Cheng, K. (2023). <em>Psychonomic Bulletin and Review, 30</em>(5), 1939–1945. Read in full. A correction to this paper exists and was not read.</li>
      <li>Older adults: Meade, Wammes and Fernandes (2018), <em>Experimental Aging Research</em>. Abstract only. Experiments planned in advance: Zhou and others (2025), <em>Consciousness and Cognition</em>. Abstract only.</li>
      <li>The twenty words, the 12 seconds for each word, the 45 seconds of sums and the way a typed word is matched (capital letters and a last "s" are ignored) are the lab's own. The grey bars come from a study with its own words and its own timing, so compare the pattern and not the exact figures.</li>
    </ul></section>`
};
