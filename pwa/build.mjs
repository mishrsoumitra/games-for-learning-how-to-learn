#!/usr/bin/env node
// Makes the labs site work offline. Run by deploy.sh after the labs are copied into site/.
//   node pwa/build.mjs [site folder]
// 1. Adds two lines to every page in the site folder (once): a link to the web manifest and
//    the script that registers the service worker.
// 2. Writes site/sw.js from pwa/sw.js with the list of files to keep on the device and a
//    version made from their content. Any change to any file gives a new version, and a new
//    version is what tells a student's browser to download the site again.
// Study Lab is left out: it builds its own worker for /study-lab/.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = process.argv[2] ?? join(here, '..', 'site');
// Longest random wait before a browser starts its one-time download (see pwa/sw.js).
const spreadMs = Number(process.env.PWA_SPREAD_MS ?? 120000);

const MANIFEST = '<link rel="manifest" href="manifest.webmanifest" data-offline>';
// updateViaCache 'all' makes the browser honour the max-age on /sw.js, so it asks the server
// for a new version at most once per expiry period instead of on every page load.
const REGISTER =
  "<script data-offline>if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',function(){navigator.serviceWorker.register('sw.js',{updateViaCache:'all'}).catch(function(){})})</script>";

for (const name of readdirSync(site).filter((f) => f.endsWith('.html'))) {
  const file = join(site, name);
  let html = readFileSync(file, 'utf8');
  if (html.includes('data-offline')) continue;
  const head = html.indexOf('</head>');
  const body = html.lastIndexOf('</body>');
  if (head === -1 || body === -1 || body < head) {
    throw new Error(`${name}: no </head> or </body> to add the offline lines to`);
  }
  html =
    html.slice(0, head) +
    MANIFEST +
    '\n' +
    html.slice(head, body) +
    REGISTER +
    '\n' +
    html.slice(body);
  writeFileSync(file, html);
}

const SKIP = new Set(['sw.js', 'vercel.json', 'study-lab']);
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name.startsWith('.') || (dir === site && SKIP.has(name))) return [];
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const template = readFileSync(join(here, 'sw.js'), 'utf8');
const files = walk(site)
  .map((full) => relative(site, full).split(sep).join('/'))
  .sort();
if (!files.includes('index.html')) throw new Error('site/index.html is missing');

const hash = createHash('sha256').update(template).update(String(spreadMs));
for (const f of files) hash.update(f).update(readFileSync(join(site, f)));
const version = hash.digest('hex').slice(0, 12);

writeFileSync(
  join(site, 'sw.js'),
  template
    .replace('__VERSION__', JSON.stringify(version))
    .replace('__FILES__', JSON.stringify(files))
    .replace('__SPREAD_MS__', JSON.stringify(spreadMs)),
);
console.log(`Offline copy: version ${version}, ${files.length} files`);
