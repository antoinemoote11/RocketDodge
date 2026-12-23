const VERSION = 'v30';
const CACHE = 'rocket-dodge-' + VERSION;
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith((async () => {
    try {
      const response = await fetch(event.request, { cache: 'no-store' });
      const copy = response.clone();
      const cache = await caches.open(CACHE);
      cache.put(event.request, copy);
      return response;
    } catch (e) {
      const cached = await caches.match(event.request, { ignoreSearch: true });
      return cached || caches.match('index.html');
    }
  })());
});
