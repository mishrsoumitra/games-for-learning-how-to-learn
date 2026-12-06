#!/usr/bin/env node
// End-to-end check of the offline copy, in the Chrome installed on this Mac.
//   node pwa/build.mjs && node pwa/test.mjs
// It serves a copy of site/ on localhost, counts every request the server gets, and checks:
//   1. after the first visit, five refreshes send no request at all;
//   2. with the server switched off, every page still opens (font and logo included);
//   3. a new deploy is ignored until /sw.js expires, then is picked up, and the old cache goes.
import { spawn, execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failures = 0;
function check(ok, label, detail = '') {
  if (!ok) failures += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  (${detail})` : ''}`);
}

/** A copy of site/ with its own freshly built sw.js, and a server that logs requests. */
function makeSite(swMaxAge) {
  const dir = mkdtempSync(join(tmpdir(), 'labs-site-'));
  cpSync(join(here, '..', 'site'), dir, {
    recursive: true,
    filter: (src) => !src.includes('.vercel') && !src.includes('study-lab'),
  });
  const build = () =>
    execFileSync(process.execPath, [join(here, 'build.mjs'), dir], {
      env: { ...process.env, PWA_SPREAD_MS: '0' },
    });
  build();
  const log = [];
  let server;
  const handler = (req, res) => {
    const path = new URL(req.url, 'http://x').pathname;
    log.push(path);
    const file = join(dir, normalize(path.endsWith('/') ? path + 'index.html' : path));
    if (!file.startsWith(dir) || !existsSync(file)) {
      res.writeHead(404).end('not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
      'Cache-Control':
        path === '/sw.js' ? `public, max-age=${swMaxAge}` : 'public, max-age=0, must-revalidate',
    });
    res.end(readFileSync(file));
  };
  const up = (port = 0) =>
    new Promise((resolve) => {
      server = createServer(handler).listen(port, '127.0.0.1', () =>
        resolve(server.address().port),
      );
    });
  const down = () =>
    new Promise((resolve) => {
      server.closeAllConnections();
      server.close(resolve);
    });
  return { dir, build, log, up, down };
}

/** One Chrome tab driven over the DevTools protocol. */
async function openTab(debugPort) {
  const target = await (
    await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: 'PUT' })
  ).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const pending = new Map();
  const errors = [];
  ws.addEventListener('message', (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      errors.push(msg.params.exceptionDetails.exception?.description ?? 'exception');
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      id += 1;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });
  await send('Page.enable');
  await send('Runtime.enable');
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    return r.result?.result?.value;
  };
  const goto = async (url) => {
    await send('Page.navigate', { url });
    for (let i = 0; i < 100; i += 1) {
      await sleep(100);
      const state = await evaluate('location.href + "|" + document.readyState');
      if (state === `${url}|complete`) return;
    }
  };
  return { send, evaluate, goto, errors };
}

const until = async (fn, ms = 15000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await fn()) return true;
    await sleep(150);
  }
  return false;
};
const CONTROLLED = `navigator.serviceWorker.ready.then(() => !!navigator.serviceWorker.controller)`;
const CACHES = `caches.keys().then((k) => k.filter((n) => n.startsWith('labs-site-')))`;

const profile = mkdtempSync(join(tmpdir(), 'labs-chrome-'));
const debugPort = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profile}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);
await until(() =>
  fetch(`http://127.0.0.1:${debugPort}/json/version`).then(
    () => true,
    () => false,
  ),
);

try {
  // ---- 1 and 2: no requests after the first visit, and every page opens offline ----------
  const a = makeSite(3600);
  const portA = await a.up();
  const base = `http://localhost:${portA}`;
  const tab = await openTab(debugPort);
  await tab.goto(`${base}/attention-lab.html`);
  check(await until(() => tab.evaluate(CONTROLLED)), 'first visit: the worker installs and takes over the page');
  const files = JSON.parse(/const FILES = (\[.*\]);/.exec(readFileSync(join(a.dir, 'sw.js'), 'utf8'))[1]);
  const cached = await tab.evaluate(
    `caches.keys().then(async (k) => (await (await caches.open(k.find((n) => n.startsWith('labs-site-')))).keys()).length)`,
  );
  check(cached === files.length, 'every file of the site is on the device', `${cached} of ${files.length}`);
  console.log(`      first visit cost ${a.log.length} requests`);

  a.log.length = 0;
  for (let i = 0; i < 5; i += 1) {
    await tab.send('Page.reload');
    await sleep(700);
  }
  await tab.goto(`${base}/how-the-mind-learns-lab.html`);
  await tab.goto(`${base}/`);
  check(a.log.length === 0, 'five refreshes and two more pages send no request', `server saw ${a.log.length}: ${a.log.join(' ')}`);

  await a.down();
  const pages = files.filter((f) => f.endsWith('.html'));
  const broken = [];
  for (const page of pages) {
    await tab.goto(`${base}/${page}#offline`);
    // Images are fetched directly: a lazy image far down the page has not loaded yet.
    const result = await tab.evaluate(`document.fonts.ready.then(async () => ({
      title: document.title,
      hasGame: document.body.innerText.length > 200,
      font: document.fonts.check('16px "Mona Sans"'),
      images: (await Promise.all([...document.images].map((i) =>
        fetch(i.src).then((r) => r.ok, () => false)))).every(Boolean),
    }))`);
    if (!result?.title || !result.hasGame || !result.font || !result.images) {
      broken.push(`${page} ${JSON.stringify(result)}`);
    }
  }
  check(broken.length === 0, `server off: all ${pages.length} pages open with font and logo`, broken.join('; '));
  await tab.goto(`${base}/`);
  check((await tab.evaluate('document.title')) === 'Learning How to Learn Labs', 'server off: the home address / opens');
  await tab.goto(`${base}/no-such-page.html`);
  check((await tab.evaluate('document.title')) === 'Learning How to Learn Labs', 'server off: an unknown address shows the home page');
  check(tab.errors.length === 0, 'no script errors on any page', tab.errors.join('; '));

  // ---- 3a: a new deploy is not fetched before /sw.js expires (expiry here: one hour) ------
  const edit = (site, title) => {
    const file = join(site.dir, 'index.html');
    writeFileSync(file, readFileSync(file, 'utf8').replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`));
    site.build();
  };
  edit(a, 'Second deploy');
  await a.up(portA);
  a.log.length = 0;
  await tab.goto(`${base}/games.html`);
  await tab.goto(`${base}/`);
  await sleep(1500);
  check(
    a.log.length === 0 && (await tab.evaluate('document.title')) === 'Learning How to Learn Labs',
    'before the expiry: a new deploy is not asked for, the saved copy is shown',
    `server saw ${a.log.length}: ${a.log.join(' ')}`,
  );
  await a.down();

  // ---- 3b: after the expiry the new deploy is picked up (expiry here: one second) ---------
  const b = makeSite(1);
  const portB = await b.up();
  const baseB = `http://localhost:${portB}`;
  await tab.goto(`${baseB}/`);
  await until(() => tab.evaluate(CONTROLLED));
  const before = await tab.evaluate(CACHES);
  edit(b, 'Second deploy');
  await sleep(1500);
  b.log.length = 0;
  await tab.goto(`${baseB}/games.html`);
  await tab.goto(`${baseB}/`);
  const shownFirst = await tab.evaluate('document.title');
  const swapped = await until(async () => {
    const now = await tab.evaluate(CACHES);
    return now.length === 1 && now[0] !== before[0];
  });
  check(swapped, 'after the expiry: the new version downloads and the old cache is removed', `${before} -> ${await tab.evaluate(CACHES)}`);
  check(shownFirst === 'Learning How to Learn Labs', 'the page that was open kept the old copy (nothing reloads by itself)');
  await tab.goto(`${baseB}/games.html`);
  await tab.goto(`${baseB}/`);
  check((await tab.evaluate('document.title')) === 'Second deploy', 'the next load shows the new deploy');
  await b.down();
  await tab.goto(`${baseB}/`);
  check((await tab.evaluate('document.title')) === 'Second deploy', 'server off: the new deploy opens offline');

  rmSync(a.dir, { recursive: true, force: true });
  rmSync(b.dir, { recursive: true, force: true });
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}

console.log(failures === 0 ? '\nAll checks passed.' : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
