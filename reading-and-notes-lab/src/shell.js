/* ============================================================
   Reading and Notes Lab — the engine every game page shares.
   (It started as a copy of the Time Management Lab's engine. The cards for reading, writing, rating and ticking are new here.)
   A game file (src/games/<id>.js) defines one object, GAME:
     id, title, time, does, steps[], minimum (text),
     async play(g)            -> the data of one run (a plain object)
     verdict(d)               -> { showed: true | false | null, line: 'one sentence' }
     result(d)                -> HTML for the result sheet (your data next to the published data)
     guide                    -> HTML for the Guide tab
   `g` is the run: cards, waits and a stage, all of which stop cleanly on Stop or Esc.
   ============================================================ */
'use strict';
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const now = () => performance.now();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN;
const med = a => { if (!a.length) return NaN; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const round = (x, d) => { const p = Math.pow(10, d || 0); return Math.round(x * p) / p; };
const pct = x => Math.round(x * 100) + '%';
const secs = ms => round(ms / 1000, 1) + ' s';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- storage: every run of this game, in this browser only ---------- */
const Store = {
  key: 'read-lab:' + GAME.id,
  load() { try { const d = JSON.parse(localStorage.getItem(this.key)); if (d && Array.isArray(d.runs)) return d; } catch (e) { } return { runs: [] }; },
  save(d) { try { localStorage.setItem(this.key, JSON.stringify(d)); } catch (e) { } },
  name() { try { return localStorage.getItem('read-lab:name') || ''; } catch (e) { return ''; } },
  setName(n) { try { localStorage.setItem('read-lab:name', n); } catch (e) { } },
  add(run) { const d = this.load(); d.runs.push(run); if (d.runs.length > 60) d.runs = d.runs.slice(-60); this.save(d); }
};

/* ---------- theme, shared by all the game pages ---------- */
(function () {
  try { const t = localStorage.getItem('read-lab:theme'); if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t; } catch (e) { }
  document.addEventListener('DOMContentLoaded', () => {
    $('#themeToggle').addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('read-lab:theme', next); } catch (e) { }
    });
  });
})();

let toastTimer = 0;
function toast(msg, ms) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms || 2600); }

/* ---------- views ---------- */
const VIEWS = ['game', 'results', 'guide'];
let currentView = 'game';
function go(v, quiet) {
  if (!VIEWS.includes(v)) v = 'game';
  if (Run.active) return;
  currentView = v;
  VIEWS.forEach(n => { $('#view-' + n).hidden = n !== v; });
  $$('.nav [data-go]').forEach(b => { if (b.dataset.go === v) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  if (v === 'results') Results.paint();
  if (!quiet) { try { history.replaceState(null, '', v === 'game' ? location.pathname + location.search : '#' + v); } catch (e) { } window.scrollTo(0, 0); }
}

/* ---------- one run of the game ---------- */
class Stopped extends Error { }
const Run = {
  active: null,
  async start() {
    if (this.active) return;
    const g = new Game();
    this.active = g;
    document.body.classList.add('is-running');
    $('#stage').hidden = false; $('#stage').classList.add('is-live');
    let data = null;
    try { data = await GAME.play(g); }
    catch (e) { if (!(e instanceof Stopped)) { console.error(e); toast('Something went wrong: ' + e.message, 5000); } }
    g.dispose();
    this.active = null;
    document.body.classList.remove('is-running');
    $('#stage').hidden = true; $('#stage').classList.remove('is-live');
    $('#card').innerHTML = '';
    if (data) {
      Store.add({ when: new Date().toISOString(), name: Store.name(), data });
      go('results');
    } else { toast('You stopped the game, so nothing was saved. Play it to the end for a result.', 4200); go('game'); }
  },
  stop() { if (this.active) this.active.abort(); }
};

class Game {
  constructor() { this._timers = new Set(); this._rejects = new Set(); this._cleanups = new Set(); this.card = $('#card'); this.dead = false; }
  /* plumbing */
  _p(exec) { return new Promise((res, rej) => { if (this.dead) return rej(new Stopped()); this._rejects.add(rej); exec(v => { this._rejects.delete(rej); res(v); }); }); }
  later(fn, ms) { const t = setTimeout(() => { this._timers.delete(t); fn(); }, ms); this._timers.add(t); return t; }
  cancel(t) { clearTimeout(t); this._timers.delete(t); }
  wait(ms) { return this._p(done => this.later(done, ms)); }
  frame() { return this._p(done => requestAnimationFrame(() => requestAnimationFrame(() => done(now())))); }
  /* ask(exec): exec gets `done`; whatever it wires up must call done(value) once */
  ask(exec) { return this._p(done => { let over = false; exec(v => { if (over) return; over = true; done(v); }); }); }
  onCleanup(fn) { this._cleanups.add(fn); return () => { this._cleanups.delete(fn); fn(); }; }
  /* a key listener that is removed when the run ends */
  keys(fn) { const h = e => fn(e); document.addEventListener('keydown', h); return this.onCleanup(() => document.removeEventListener('keydown', h)); }
  abort() { this.dead = true; this._rejects.forEach(r => r(new Stopped())); this._rejects.clear(); }
  dispose() { this.dead = true; this._timers.forEach(clearTimeout); this._timers.clear(); this._cleanups.forEach(f => { try { f(); } catch (e) { } }); this._cleanups.clear(); }
  status(text) { $('#statusText').textContent = text; }
  progress(f) { $('#progressBar').style.width = Math.round(clamp(f, 0, 1) * 100) + '%'; }

  /* ---- cards ---- */
  html(h) { this.card.innerHTML = h; return this.card; }
  _head(o) { return (o.eyebrow ? `<div class="q-eyebrow">${o.eyebrow}</div>` : '') + (o.title ? `<h2 class="q-title">${o.title}</h2>` : '') + (o.body ? `<div class="q-body">${o.body}</div>` : ''); }
  /* a card to read, with one button */
  async say(o) {
    this.html(this._head(o) + (o.note ? `<p class="q-note">${o.note}</p>` : '') + `<div class="controls"><button class="btn btn-primary" id="qGo">${o.btn || 'Continue'} <kbd>Enter</kbd></button></div>`);
    const t0 = now();
    return this.ask(done => {
      const fin = () => { off(); done(now() - t0); };
      const off = this.keys(e => { if (e.key === 'Enter' && now() - t0 > 350) { e.preventDefault(); fin(); } });
      $('#qGo').addEventListener('click', fin);
    });
  }
  /* pick one of some options; returns { value, ms } */
  async choose(o) {
    const opts = o.options.map((x, i) => `<button class="choice" data-i="${i}">${o.keys === false ? '' : `<kbd>${i + 1}</kbd>`}<span>${x.label}${x.sub ? `<small>${x.sub}</small>` : ''}</span></button>`).join('');
    this.html(this._head(o) + `<div class="choices${o.row ? ' row' : ''}">${opts}</div>` + (o.note ? `<p class="q-note">${o.note}</p>` : ''));
    const t0 = await this.frame();
    return this.ask(done => {
      const fin = i => { off(); done({ value: o.options[i].value, index: i, ms: now() - t0 }); };
      const off = this.keys(e => { const i = parseInt(e.key, 10) - 1; if (o.keys !== false && i >= 0 && i < o.options.length && !e.metaKey && !e.ctrlKey) { e.preventDefault(); fin(i); } });
      $$('.choice', this.card).forEach(b => b.addEventListener('click', () => fin(+b.dataset.i)));
    });
  }
  /* type a number; returns the number */
  async number(o) {
    this.html(this._head(o) + `<div class="answer-row"><label class="num-wrap"><input class="num-input" id="qNum" inputmode="decimal" autocomplete="off" placeholder="${o.placeholder || ''}"><span class="unit">${o.unit || ''}</span></label><button class="btn btn-primary" id="qGo">${o.btn || 'OK'} <kbd>Enter</kbd></button></div><p class="q-err" id="qErr"></p>` + (o.note ? `<p class="q-note">${o.note}</p>` : ''));
    const inp = $('#qNum'); inp.focus();
    return this.ask(done => {
      const fin = () => {
        const v = parseFloat(inp.value.replace(',', '.'));
        if (!isFinite(v) || (o.min != null && v < o.min) || (o.max != null && v > o.max)) { $('#qErr').textContent = o.err || `Type a number${o.min != null ? ' from ' + o.min : ''}${o.max != null ? ' to ' + o.max : ''}.`; inp.focus(); return; }
        off(); done(v);
      };
      const off = this.keys(e => { if (e.key === 'Enter') { e.preventDefault(); fin(); } });
      $('#qGo').addEventListener('click', fin);
    });
  }
  /* a passage to read. o.secs: the card goes on by itself after that many seconds (a bar shows the time).
     o.min: the button works only after that many seconds. Returns the time spent, in ms. */
  async read(o) {
    this.html(this._head(o) + `<div class="passage${o.big ? ' big' : ''}" id="qPass">${o.text}</div>` + (o.secs ? `<div class="timebar"><i id="qBar"></i></div>` : '') + (o.note ? `<p class="q-note">${o.note}</p>` : '') + (o.secs && !o.early ? '' : `<div class="controls"><button class="btn btn-primary" id="qGo">${o.btn || 'I have read it'} <kbd>Enter</kbd></button></div>`));
    const t0 = await this.frame();
    if (o.secs) { const bar = $('#qBar'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${o.secs * 1000}ms linear`; bar.style.width = '0%'; }
    return this.ask(done => {
      let t = 0;
      const fin = () => { if (o.min && now() - t0 < o.min * 1000) { toast('Read it to the end first.', 1600); return; } off(); if (t) this.cancel(t); done(now() - t0); };
      const off = this.keys(e => { if (e.key === 'Enter' && $('#qGo') && now() - t0 > 350) { e.preventDefault(); fin(); } });
      if ($('#qGo')) $('#qGo').addEventListener('click', fin);
      if (o.secs) t = this.later(() => { off(); done(now() - t0); }, o.secs * 1000);
    });
  }
  /* a box to write in. o.secs: the card goes on by itself when the time is over. o.minChars: the least you must write.
     o.keep: HTML shown above the box while you write. Returns { text, ms }. */
  async write(o) {
    this.html(this._head(o) + (o.keep ? `<div class="passage">${o.keep}</div>` : '') + `<textarea class="write" id="qText" rows="${o.rows || 5}" placeholder="${esc(o.placeholder || 'Write here')}" autocomplete="off" autocapitalize="${o.caps || 'sentences'}" spellcheck="false"></textarea>` + (o.secs ? `<div class="timebar"><i id="qBar"></i></div>` : '') + `<p class="q-err" id="qErr"></p>` + (o.note ? `<p class="q-note">${o.note}</p>` : '') + `<div class="controls"><button class="btn btn-primary" id="qGo">${o.btn || 'I am done'}</button></div>`);
    const box = $('#qText'); if (!o.nofocus) box.focus();
    const t0 = now();
    if (o.secs) { const bar = $('#qBar'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${o.secs * 1000}ms linear`; bar.style.width = '0%'; }
    return this.ask(done => {
      let t = 0;
      const fin = () => { if (o.minChars && box.value.trim().length < o.minChars) { $('#qErr').textContent = o.err || 'Write a little more before you go on.'; box.focus(); return; } if (t) this.cancel(t); done({ text: box.value.trim(), ms: now() - t0 }); };
      $('#qGo').addEventListener('click', fin);
      if (o.secs) t = this.later(() => done({ text: box.value.trim(), ms: now() - t0 }), o.secs * 1000);
    });
  }
  /* a scale from o.lo to o.hi (default 1 to 7) with a label at each end. Returns the number. */
  async rate(o) {
    const lo = o.lo == null ? 1 : o.lo, hi = o.hi == null ? 7 : o.hi; let b = '';
    for (let v = lo; v <= hi; v++) b += `<button class="scale-btn" data-v="${v}">${v}</button>`;
    this.html(this._head(o) + `<div class="scale"><div class="scale-row">${b}</div><div class="scale-ends"><span>${o.loLabel || ''}</span><span>${o.hiLabel || ''}</span></div></div>` + (o.note ? `<p class="q-note">${o.note}</p>` : ''));
    const t0 = await this.frame();
    return this.ask(done => {
      const fin = v => { off(); done(v); };
      const off = this.keys(e => { const v = parseInt(e.key, 10); if (!isNaN(v) && v >= lo && v <= hi && hi <= 9 && now() - t0 > 250 && !e.metaKey && !e.ctrlKey) { e.preventDefault(); fin(v); } });
      $$('.scale-btn', this.card).forEach(x => x.addEventListener('click', () => fin(+x.dataset.v)));
    });
  }
  /* a list to tick. o.items: [html]. Returns an array of true / false, one for each item. */
  async tick(o) {
    this.html(this._head(o) + (o.keep ? `<div class="passage">${o.keep}</div>` : '') + `<div class="ticks">${o.items.map((x, i) => `<label class="tick"><input type="checkbox" data-i="${i}"><span>${x}</span></label>`).join('')}</div>` + (o.note ? `<p class="q-note">${o.note}</p>` : '') + `<div class="controls"><button class="btn btn-primary" id="qGo">${o.btn || 'Continue'}</button></div>`);
    return this.ask(done => { $('#qGo').addEventListener('click', () => done($$('.tick input', this.card).map(x => x.checked))); });
  }
  /* some questions with one right answer each. qs: [{ id, q, options: [..], right: index }]. The options are shown in a chance order.
     Returns [{ id, right: true | false, said }]. */
  async questions(qs, o) {
    o = o || {}; const out = [];
    for (let i = 0; i < qs.length; i++) {
      const q = qs[i], order = q.fixed ? q.options.map((_, k) => k) : shuffle(q.options.map((_, k) => k));
      this.expectIndex = order.indexOf(q.right);
      if (o.progress) this.progress(o.progress[0] + (o.progress[1] - o.progress[0]) * i / qs.length);
      const r = await this.choose({ eyebrow: `${o.label || 'Question'} ${i + 1} of ${qs.length}`, title: q.q, body: q.body, options: order.map(k => ({ label: q.options[k], value: k })) });
      out.push({ id: q.id, right: r.value === q.right, said: r.value });
    }
    this.expectIndex = null;
    return out;
  }
  /* ---- a two-button pad for fast tasks. pad() draws it once; show() sets a trial; respond() waits for a press ---- */
  pad(o) {
    this.html(`<div class="rt"><div class="rt-cue" id="rtCue">&nbsp;</div><div class="rt-stim" id="rtStim">&nbsp;</div><div class="timebar" id="rtBar" ${o.bar ? '' : 'hidden'}><i id="rtBarI"></i></div><div class="fb" id="rtFb">&nbsp;</div><div class="rt-keys"><button id="rtL"><span>${o.left}</span><kbd>F</kbd></button><button id="rtR"><span>${o.right}</span><kbd>J</kbd></button></div>${o.hint ? `<p class="q-note">${o.hint}</p>` : ''}</div>`);
    this._padHit = null;
    const hit = side => e => { if (e) e.preventDefault(); if (this._padHit) this._padHit(side); };
    $('#rtL').addEventListener('pointerdown', hit('L')); $('#rtR').addEventListener('pointerdown', hit('R'));
    if (this._padOff) this._padOff();
    this._padOff = this.keys(e => { if (e.repeat || e.metaKey || e.ctrlKey) return; const k = e.key.toLowerCase(); if (k === 'f' || k === 'arrowleft') hit('L')(e); else if (k === 'j' || k === 'arrowright') hit('R')(e); });
  }
  show(cue, stim) { if (cue != null) $('#rtCue').innerHTML = cue; $('#rtStim').innerHTML = stim; }
  feedback(text, cls) { const f = $('#rtFb'); f.textContent = text || '\u00a0'; f.className = 'fb' + (cls ? ' ' + cls : ''); }
  /* waits for a press; with a deadline (ms) it returns side null when the time is over */
  respond(deadline) {
    const t0 = now(), bar = $('#rtBarI');
    if (bar && deadline) { bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${deadline}ms linear`; bar.style.width = '0%'; }
    return this.ask(done => {
      let t = 0;
      this._padHit = side => { this._padHit = null; if (t) this.cancel(t); done({ side, ms: now() - t0 }); };
      if (deadline) t = this.later(() => { this._padHit = null; done({ side: null, ms: deadline }); }, deadline);
    });
  }
  /* 3, 2, 1 */
  async countdown(label) {
    for (let n = 3; n >= 1; n--) { this.html(`<div class="q-eyebrow">${label || 'Get ready'}</div><div class="big-count">${n}</div>`); await this.wait(700); }
  }
}

/* ---------- drawing helpers for result sheets ---------- */
/* rows: [{ label, you, pub, max, fmt }] — your bar in blue, the published bar in grey under it */
function vsBars(rows, opt) {
  opt = opt || {};
  const f = (r, v) => v == null || isNaN(v) ? 'no data' : (r.fmt ? r.fmt(v) : String(v));
  const w = (r, v) => v == null || isNaN(v) ? 0 : clamp(Math.abs(v) / r.max * 100, 0, 100);
  return `<div class="legend"><span><i></i>${opt.you || 'You'}</span>${opt.pub === false ? '' : `<span><i class="pub"></i>${opt.pub || 'The published study'}</span>`}</div><div class="bars">` + rows.map(r =>
    `<div class="bar-row"><span>${r.label}</span><span class="bar"><i style="width:${w(r, r.you)}%"></i></span><span class="lab"><b>${f(r, r.you)}</b></span></div>` +
    (r.pub == null ? '<div class="bar-row pub"></div>' : `<div class="bar-row pub"><span>${r.publabel || 'published'}</span><span class="bar"><i style="width:${w(r, r.pub)}%"></i></span><span class="lab">${f(r, r.pub)}</span></div>`)
  ).join('') + '</div>';
}
/* bars for published figures only: rows = [{ label, pub, max, fmt, publabel }] */
function pubBars(rows, legend) {
  return `<div class="legend"><span><i class="pub"></i>${legend}</span></div><div class="bars">` + rows.map(r => `<div class="bar-row pub solo"><span>${r.label}</span><span class="bar"><i style="width:${clamp(r.pub / r.max * 100, 0, 100)}%"></i></span><span class="lab"><b>${r.fmt ? r.fmt(r.pub) : r.pub}</b></span></div>`).join('') + '</div>';
}
function cells(list) { return '<div class="cells">' + list.map(c => `<div class="cell"><span class="k">${c.k}</span><span class="v">${c.v}</span>${c.d ? `<span class="d">${c.d}</span>` : ''}</div>`).join('') + '</div>'; }
/* a small line chart: series = [{ cls: 'you' | 'pub', pts: [[x, y], ...] }] */
function lineChart(series, o) {
  const W = 460, H = 250, L = 40, R = 12, T = 14, B = 38;
  const X = x => L + (x - o.x0) / (o.x1 - o.x0) * (W - L - R), Y = y => H - B - (y - o.y0) / (o.y1 - o.y0) * (H - T - B);
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || 'chart')}">`;
  (o.yt || []).forEach(t => { s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}"/><text class="ax" x="${L - 6}" y="${Y(t) + 4}" text-anchor="end">${o.yf ? o.yf(t) : t}</text>`; });
  (o.xt || []).forEach(t => { s += `<text class="ax" x="${X(t[0])}" y="${H - B + 16}" text-anchor="middle">${t[1]}</text>`; });
  if (o.xl) s += `<text class="ax" x="${(L + W - R) / 2}" y="${H - 4}" text-anchor="middle">${o.xl}</text>`;
  series.forEach(se => {
    const pts = se.pts.filter(p => p[1] != null && !isNaN(p[1]));
    if (!pts.length) return;
    s += `<path class="${se.cls}" d="${pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(clamp(p[1], o.y0, o.y1)).toFixed(1)).join(' ')}"/>`;
    pts.forEach(p => { s += `<circle class="${se.cls}-dot" r="3.5" cx="${X(p[0]).toFixed(1)}" cy="${Y(clamp(p[1], o.y0, o.y1)).toFixed(1)}"/>`; });
  });
  return s + '</svg>';
}

/* ---------- results view ---------- */
const Results = {
  paint() {
    const d = Store.load(), box = $('#resultsBody');
    if (!d.runs.length) { box.innerHTML = '<div class="empty">You have not finished this game yet. Play it once and your result sheet will be here.</div>'; return; }
    const run = d.runs[d.runs.length - 1], v = GAME.verdict(run.data);
    const pill = v.showed === true ? '<span class="pill good">The published result showed up in your data</span>' : v.showed === false ? '<span class="pill warn">The published result did not show up this time</span>' : '<span class="pill neutral">' + (v.tag || 'Your answers next to the published figures') + '</span>';
    const when = new Date(run.when);
    let h = `<div class="sheet" id="sheet"><div class="sheet-head"><div><div class="eyebrow">Result sheet</div><h2>${GAME.title}</h2></div><div class="who">${run.name ? esc(run.name) + '<br>' : ''}${when.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}, ${when.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</div></div>`;
    h += `<div class="verdict">${pill}<div class="line">${v.line}</div></div>`;
    h += GAME.result(run.data);
    h += `<div class="controls"><button class="btn btn-primary" id="rAgain">Play it again</button><button class="btn" data-go="guide">Read what the research says</button><a class="btn" href="${HUB}">Go to the next game</a><button class="btn btn-quiet" id="rJson">Save my data (JSON)</button><button class="btn btn-quiet" id="rCsv">Save my data (CSV)</button></div></div>`;
    if (d.runs.length > 1) {
      h += `<div class="block"><h3>Every time you have played this game on this device</h3><div class="table-wrap"><table><tr><th>Date</th><th>Did the published result show up?</th><th>In one line</th></tr>` +
        d.runs.slice().reverse().map(r => { const x = GAME.verdict(r.data); return `<tr><td>${new Date(r.when).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td>${x.showed === true ? 'Yes' : x.showed === false ? 'No' : 'No right or wrong here'}</td><td>${x.line}</td></tr>`; }).join('') + '</table></div></div>';
    }
    box.innerHTML = h;
    $('#rAgain').addEventListener('click', () => { go('game'); Run.start(); });
    $('#rJson').addEventListener('click', () => download(GAME.id + '.json', JSON.stringify({ game: GAME.id, title: GAME.title, runs: d.runs }, null, 2), 'application/json'));
    $('#rCsv').addEventListener('click', () => download(GAME.id + '.csv', toCsv(d.runs), 'text/csv'));
    $$('[data-go]', box).forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  }
};
function flat(o, pre, out) { out = out || {}; for (const k in o) { const v = o[k], key = pre ? pre + '.' + k : k; if (v && typeof v === 'object' && !Array.isArray(v)) flat(v, key, out); else out[key] = Array.isArray(v) ? (v.length && typeof v[0] === 'object' ? JSON.stringify(v) : v.join(' ')) : v; } return out; }
function toCsv(runs) {
  const rows = runs.map(r => Object.assign({ when: r.when, name: r.name || '' }, flat(r.data)));
  const cols = Array.from(rows.reduce((s, r) => { Object.keys(r).forEach(k => s.add(k)); return s; }, new Set()));
  const q = v => { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  return cols.join(',') + '\n' + rows.map(r => cols.map(c => q(r[c])).join(',')).join('\n') + '\n';
}
function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = 'reading-lab-' + name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }

/* ---------- start ---------- */
const HUB = 'reading-and-notes-lab.html';
document.addEventListener('DOMContentLoaded', () => {
  if (GAME.css) { const st = document.createElement('style'); st.textContent = GAME.css; document.head.appendChild(st); }
  $('#guideBody').innerHTML = GAME.guide;
  const nm = $('#whoName'); nm.value = Store.name(); nm.addEventListener('input', () => Store.setName(nm.value.trim().slice(0, 40)));
  $$('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  $('#btnStart').addEventListener('click', () => Run.start());
  $('#btnStopRun').addEventListener('click', () => Run.stop());
  $('#btnStopStage').addEventListener('click', () => Run.stop());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') Run.stop(); });
  $('#wayBack').addEventListener('click', () => { if (currentView !== 'game') go('game'); else location.href = HUB; });
  const h = location.hash.slice(1); if (h === 'results' || h === 'guide') go(h, true);
});

/* ---------- guess-first quiz, for results that one person cannot feel in a few minutes ----------
   item: { id, q, body, unit, min, max, real, close (how far off still counts as close, as a share; default .25),
           say (what the study found, shown after the guess), fmt }
   or a choice item: { id, q, body, options: [..], right: index, say } */
async function quizPlay(g, items) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i]; g.progress(i / items.length); g.status(`Question ${i + 1} of ${items.length}`);
    let guess, ok;
    if (it.options) {
      const c = await g.choose({ eyebrow: `Question ${i + 1} of ${items.length}`, title: it.q, body: it.body, options: it.options.map((o, k) => ({ label: o, value: k })) });
      guess = c.value; ok = guess === it.right;
      await g.say({ eyebrow: ok ? 'You were right' : 'That is not what the study found', title: it.options[it.right], body: `<p>${ok ? '' : 'You chose: ' + it.options[guess] + '. '}</p>${it.say}`, btn: i < items.length - 1 ? 'Next question' : 'See my result sheet' });
    } else {
      guess = await g.number({ eyebrow: `Question ${i + 1} of ${items.length}`, title: it.q, body: it.body, unit: it.unit, min: it.min, max: it.max, note: 'Make a guess first. We will show you the published figure after you answer.' });
      ok = Math.abs(guess - it.real) <= Math.abs(it.real) * (it.close || 0.25) + (it.slack || 0);
      const f = it.fmt || (v => v + ' ' + it.unit);
      await g.say({ eyebrow: ok ? 'Your guess was close' : guess < it.real ? 'The published figure is higher' : 'The published figure is lower', title: `You said ${f(guess)}. The study found ${f(it.real)}.`, body: it.say, btn: i < items.length - 1 ? 'Next question' : 'See my result sheet' });
    }
    out.push({ item: it.id, guess, close: ok });
  }
  return { answers: out };
}
function quizVerdict(items, d) { const n = d.answers.filter(a => a.close).length; return { showed: null, tag: 'Your guesses next to the published figures', line: `Your answer was right or close on ${n} of ${d.answers.length} questions.` }; }
function quizResult(items, d) {
  const nums = [], rest = [];
  d.answers.forEach(a => {
    const it = items.find(x => x.id === a.item); if (!it) return;
    if (it.options) rest.push(`<div class="status-row"><b>${a.close ? 'Right' : 'Not right'}</b><span><b>${it.q}</b><br>You chose: ${it.options[a.guess]}.${a.close ? '' : ' The study found: ' + it.options[it.right] + '.'}</span></div>`);
    else nums.push({ label: it.short || it.q, you: a.guess, pub: it.real, publabel: 'published', max: Math.max(a.guess, it.real, it.scale || 0) * 1.05 || 1, fmt: it.fmt || (v => v + ' ' + it.unit) });
  });
  return (nums.length ? `<div class="block"><h3>Your guesses and the published figures</h3>${vsBars(nums, { you: 'Your guess', pub: 'The published figure' })}</div>` : '') + (rest.length ? `<div class="block"><h3>The questions with a choice</h3><div>${rest.join('')}</div></div>` : '');
}
