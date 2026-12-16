// AXEN prototype service worker. Network first, so testers always get the
// latest build when online; the cache only steps in when they're offline.
const CACHE = 'axen-v18';
const CORE = [
  '/', '/start.css',
  '/a/', '/a/style.css', '/b/', '/b/style.css', '/c/', '/c/style.css', '/d/', '/d/style.css', '/d/app.js',
  '/shared/app.js', '/shared/core.js', '/shared/data.js', '/shared/base.css', '/shared/img/wordmark.png',
  '/shared/fonts/BarlowCondensed-600.woff2', '/shared/fonts/BarlowCondensed-700.woff2',
  '/shared/fonts/BarlowCondensed-800.woff2', '/shared/fonts/Montserrat-300-700.woff2',
  '/shared/fonts/InstrumentSerif-normal.woff2', '/shared/fonts/InstrumentSerif-italic.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('/'))),
  );
});
