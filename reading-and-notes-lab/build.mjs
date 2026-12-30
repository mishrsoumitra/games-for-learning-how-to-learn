#!/usr/bin/env node
/* Build the Reading and Notes Lab.
   Every game is written in its own file, src/games/<id>.js, and is built into its own
   page, <id>.html, which needs nothing else: the font, the logo, the styles and the
   engine are all inside it. The page that lists the games is reading-and-notes-lab.html.

   Use:  node reading-and-notes-lab/build.mjs
   Add a game: write src/games/<id>.js, add its id to PARTS below, build again. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, 'src');
const read = f => readFileSync(join(SRC, f), 'utf8');

/* The order of the games on the list page. */
const PARTS = JSON.parse(read('parts.json'));

const favicon = read('favicon.html').trim();
const logo = read('logo.html').trim();
const css = `${read('font.css')}\n${read('tokens.css')}\n${read('shell.css')}`;
const shell = read('shell.js');
const safe = js => js.replace(/<\/script/gi, '<\\/script');
const strip = h => h.replace(/<[^>]+>/g, '');

function loadGame(id) {
  const src = read(`games/${id}.js`);
  const GAME = new Function(src + '\nreturn GAME;')();
  if (GAME.id !== id) throw new Error(`${id}.js says its id is ${GAME.id}`);
  for (const k of ['title', 'time', 'does', 'steps', 'play', 'verdict', 'result', 'guide', 'kind']) if (GAME[k] == null) throw new Error(`${id}.js has no ${k}`);
  return { src, GAME };
}

const head = (title, desc) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
${favicon}
<meta name="description" content="${desc.replace(/"/g, '&quot;')}">
<style>
${css}
</style>
</head>`;

const crown = (nav, backTitle) => `<header class="crown">
  <div class="crown-start">
    <div class="way">
      <button class="way-btn" id="wayBack" type="button" title="${backTitle}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 3.5 5 8l4.5 4.5"/></svg>Back</button>
      <a class="way-btn" id="wayHome" href="./" title="Go to the page that lists all the labs"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 7.5 8 2.5l5.5 5v6h-3.5v-4H6v4H2.5z"/></svg>All labs</a>
    </div>
    <a class="brand" href="reading-and-notes-lab.html" aria-label="Reading and Notes Lab, the list of games">
      ${logo}
      <span class="brand-name">Reading and Notes Lab</span>
    </a>
  </div>
  <nav class="nav" aria-label="Sections">
${nav}
    <button class="theme-toggle" id="themeToggle" aria-label="Toggle light or dark theme" title="Light / dark"><span aria-hidden="true"></span></button>
  </nav>
</header>`;

/* "All labs" goes to the folder the page is in when it is on the site, and to the hosted site when the file is opened from a disk. */
const wayHome = `(function () {
  var a = document.getElementById('wayHome');
  a.href = location.protocol === 'file:' ? 'https://learning-how-to-learn-labs.vercel.app/' : new URL('./', location.href).href;
})();`;

function gamePage(id, n, total, part) {
  const { src, GAME } = loadGame(id);
  const html = `${head(GAME.title + ' · Reading and Notes Lab', strip(GAME.does))}
<body>
${crown(`    <button data-go="game" aria-current="page">The game</button>
    <button data-go="results">Results</button>
    <button data-go="guide">Guide</button>
    <button class="nav-stop" id="btnStopRun">Stop <kbd>Esc</kbd></button>`, 'Go back one step')}
<main>
  <section class="view" id="view-game">
    <div class="view-head">
      <div class="eyebrow">Game ${n} of ${total} · ${part}</div>
      <h1>${GAME.title}</h1>
      <p class="lede">${GAME.does}</p>
      <div class="facts"><span class="tag blue">${GAME.time}</span><span class="tag">${GAME.kind}</span>${GAME.needs ? `<span class="tag">${GAME.needs}</span>` : ''}</div>
    </div>
    <div class="block">
      <h3>What you will do</h3>
      <ol class="steps">${GAME.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    </div>
    <div class="field"><label for="whoName">Your name. It is printed on your result sheet, and it stays on this device.</label><input type="text" id="whoName" maxlength="40" autocomplete="off" placeholder="Your name"></div>
    <div class="controls"><button class="btn btn-primary" id="btnStart">Start the game</button><button class="btn btn-quiet" data-go="guide">I have played it, show me the research</button></div>
    <p class="muted" style="font-size:14px">Play the game before you read the Guide. The Guide tells you what the game is testing, and the game works best when you don't know.</p>
    <div class="stage" id="stage" hidden>
      <div class="stage-top"><div class="status"><span class="dot"></span><span id="statusText">${GAME.title}</span></div><button class="btn" id="btnStopStage">Stop</button></div>
      <div class="progress"><i id="progressBar"></i></div>
      <div class="qcard" id="card"></div>
    </div>
  </section>
  <section class="view" id="view-results" hidden>
    <div class="view-head"><div class="eyebrow">${GAME.title}</div><h1>Your results</h1><p class="lede">Your own data is drawn in blue. Where we saw the number from a published study, it is drawn in grey next to yours. Everything stays in this browser on this device.</p></div>
    <div id="resultsBody"></div>
  </section>
  <section class="view" id="view-guide" hidden>
    <div class="view-head"><div class="eyebrow">${GAME.title}</div><h1>What the research says</h1></div>
    <div class="guide" id="guideBody"></div>
  </section>
</main>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
${safe(src)}
</script>
<script>
${safe(shell)}
${wayHome}
</script>
</body>
</html>
`;
  writeFileSync(join(HERE, id + '.html'), html);
  return GAME;
}

/* ---------- the page that lists the games ---------- */
function hubPage(games) {
  const total = games.length;
  let n = 0;
  const parts = PARTS.map(p => `    <div class="part-title"><b>${p.title}</b><span>${p.sub}</span></div>
    <ul class="games">
${p.games.map(id => { const G = games.find(g => g.id === id); n++; return `      <li><a class="game-card" href="${id}.html" data-id="${id}"><div class="eyebrow"><b>Game ${n}</b><span>${G.kind}</span></div><h3>${G.title}</h3><p>${G.card || G.does}</p><div class="meta"><span>${G.time}</span><span class="done" hidden>You have played this</span></div></a></li>`; }).join('\n')}
    </ul>`).join('\n');
  const html = `${head('Reading and Notes Lab', `${total} findings about reading, taking notes and studying that held up when other researchers tested them again, each as a short game in its own page.`)}
<body>
${crown(`    <button data-go="games" aria-current="page">The games</button>
    <button data-go="research">The research</button>`, 'Go to the page that lists all the labs')}
<main>
  <section class="view" id="view-games">
    <div class="view-head">
      <div class="eyebrow">Learning How to Learn</div>
      <h1>Reading and Notes Lab</h1>
      <p class="lede">${read('hub-lede.html').trim()}</p>
      <div class="facts"><span class="tag blue">${total} games, each on its own page</span><span class="tag">2 to 7 minutes each</span><span class="tag" id="doneCount" hidden></span></div>
    </div>
${parts}
  </section>
  <section class="view" id="view-research" hidden>
    <div class="view-head"><div class="eyebrow">How the games were chosen</div><h1>The research</h1></div>
    <div class="guide">${read('hub-research.html')}</div>
  </section>
</main>
<script>
(function () {
  try { var t = localStorage.getItem('read-lab:theme'); if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t; } catch (e) { }
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  document.getElementById('themeToggle').addEventListener('click', function () {
    var cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('read-lab:theme', next); } catch (e) { }
  });
  var view = 'games';
  function go(v) {
    view = v === 'research' ? 'research' : 'games';
    document.getElementById('view-games').hidden = view !== 'games';
    document.getElementById('view-research').hidden = view !== 'research';
    $$('.nav [data-go]').forEach(function (b) { if (b.dataset.go === view) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    try { history.replaceState(null, '', view === 'games' ? location.pathname : '#research'); } catch (e) { }
    window.scrollTo(0, 0);
  }
  $$('.nav [data-go]').forEach(function (b) { b.addEventListener('click', function () { go(b.dataset.go); }); });
  if (location.hash === '#research') go('research');
  var home = location.protocol === 'file:' ? 'https://learning-how-to-learn-labs.vercel.app/' : new URL('./', location.href).href;
  document.getElementById('wayHome').href = home;
  document.getElementById('wayBack').addEventListener('click', function () { if (view !== 'games') go('games'); else location.href = home; });
  /* mark the games that have been played on this device */
  var done = 0;
  $$('.game-card').forEach(function (c) {
    try { var d = JSON.parse(localStorage.getItem('read-lab:' + c.dataset.id)); if (d && d.runs && d.runs.length) { c.querySelector('.done').hidden = false; done++; } } catch (e) { }
  });
  if (done) { var dc = document.getElementById('doneCount'); dc.hidden = false; dc.textContent = 'You have played ' + done + ' of ${total}'; }
})();
</script>
</body>
</html>
`;
  writeFileSync(join(HERE, 'reading-and-notes-lab.html'), html);
}

const ids = PARTS.flatMap(p => p.games);
const only = process.argv.slice(2);   /* node build.mjs rn-two-bars  builds that one page, for a quick test */
const games = [];
let n = 0;
for (const p of PARTS) for (const id of p.games) { n++; if (only.length && !only.includes(id)) continue; games.push(gamePage(id, n, ids.length, p.title)); }
if (!only.length) hubPage(games);
console.log(`Built ${games.length} game pages${only.length ? '' : ' and reading-and-notes-lab.html'}`);
