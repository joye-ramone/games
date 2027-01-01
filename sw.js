const CACHE_NAME = 'games-hub-v14';
const ASSETS = [
  './',
  './index.html',
  './games.json',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(ASSETS.map((u) => cache.add(new Request(u, { cache: 'no-cache' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k.startsWith('games-hub-')).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Only handle hub-level files; let individual game subdirectories use their own service workers
  const basePath = new URL('./', self.location).pathname;
  const rel = url.pathname.startsWith(basePath) ? url.pathname.slice(basePath.length) : '';
  if (rel.includes('/') && !rel.startsWith('icons/')) return;

  event.respondWith(
    fetch(new Request(event.request.url, { cache: 'no-cache' }))
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
  );
});
