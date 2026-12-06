/* Service worker for the labs site (every page outside /study-lab/, which has its own worker
   and its own cache; this one only reads that cache for the address /study-lab, see below).
   Filled in by pwa/build.mjs at deploy time: a version made from the content of every file,
   the list of files, and the longest wait before the first download starts.

   What it does:
   - Install: download every file of the site into a cache named after the version. Files are
     fetched one at a time after a random wait, so a hall of students opening the site in the
     same minute does not send one burst of requests from one campus address. If a download
     fails, the install fails, the old version keeps serving, and the next page load tries
     again from where it stopped.
   - Fetch: answer every page load and refresh from the cache. No request goes to the server.
   - Update: the browser re-reads /sw.js once its HTTP expiry has passed (the max-age set in
     site/vercel.json, and never more than 24 hours). A new deploy changes the version, so the
     new worker installs, takes over, and removes the old cache. An open page is never
     reloaded; the student gets the new version on their next load. */

const VERSION = "279d72ecf989";
const FILES = ["attention-lab.html","derivation-lab.html","disturbance-lab.html","expert-novice-lab.html","fonts/mona-sans.woff2","games.html","how-the-mind-learns-lab.html","icon-192.png","icon-512.png","index.html","learning-to-read-lab.html","manifest.webmanifest","nst-logo.png","replicated-experiments-lab.html","thinking-fast-and-slow-lab.html","working-memory-lab.html"];
const SPREAD_MS = 120000;
const PREFIX = 'labs-site-';
const CACHE = PREFIX + VERSION;
const STUDY_LAB = '/study-lab';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const absolute = (path) => new URL(path, self.location).href;

/* A browser refuses to show a page from a response that was redirected. A copy with the same
   body and headers is accepted. */
function plain(response) {
  if (!response.redirected) return response;
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

async function download() {
  const cache = await caches.open(CACHE);
  let first = true;
  for (const file of FILES) {
    const url = absolute(file);
    if (await cache.match(url, { ignoreVary: true })) continue;
    await wait(first ? Math.random() * SPREAD_MS : 100 + Math.random() * 300);
    first = false;
    // 'reload' skips the browser's HTTP cache, so the copy always comes from this deploy.
    const response = await fetch(new Request(url, { cache: 'reload' }));
    if (!response.ok) throw new Error(`Could not download ${file}`);
    await cache.put(url, plain(response));
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(download().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === STUDY_LAB || url.pathname.startsWith(STUDY_LAB + '/')) {
    // Study Lab's own worker covers /study-lab/..., but its home address is /study-lab (no
    // slash), which is outside that worker's reach and lands here. Answer it, and the files
    // it asks for, from the cache Study Lab's worker filled; go to the server only on a miss.
    const key = url.pathname === STUDY_LAB ? absolute(STUDY_LAB + '/') : request.url;
    event.respondWith(
      caches.match(key, { ignoreVary: true }).then((hit) => (hit ? plain(hit) : fetch(request))),
    );
    return;
  }

  const path = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(absolute(path), { ignoreVary: true });
      if (hit) return hit;
      try {
        return await fetch(request);
      } catch (error) {
        // Offline and not a file of the site: show the home page instead of a browser error.
        if (request.mode === 'navigate') {
          const home = await cache.match(absolute('/index.html'), { ignoreVary: true });
          if (home) return home;
        }
        throw error;
      }
    }),
  );
});
