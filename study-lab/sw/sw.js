/* Study Lab service worker.
   Filled in at build time by vite.config.ts (version, base path and the list of built files).
   Strategy: precache every built file on install; serve hashed assets and page navigations
   from the cache, so a page load or refresh sends no request and the app opens offline. A new
   deploy changes the version; the browser re-reads sw.js once its HTTP expiry has passed
   (max-age in site/vercel.json), installs the new files and removes the old cache. Nothing is
   fetched from other origins. */

const VERSION = __VERSION__;
const BASE = __BASE__;
const PRECACHE = __PRECACHE__;
const CACHE = `study-lab-${VERSION}`;

/* The host answers /study-lab/ with a redirect to /study-lab, and a browser refuses to show a
   page from a response that was redirected. A copy with the same body and headers is accepted. */
function withoutRedirect(response) {
  if (!response.redirected) return response;
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE && k.startsWith('study-lab-'))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      caches
        .open(CACHE)
        .then((cache) => cache.match(BASE))
        .then((hit) => (hit ? withoutRedirect(hit) : fetch(request))),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ||
        fetch(request).then((response) => {
          if (response.ok && url.pathname.startsWith(`${BASE}assets/`)) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        }),
    ),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});
