/* Diary 2026 — Offline App-Shell Service Worker */
const CACHE_NAME = 'diary-2026-v41';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css?v=41',
  './seed-data.js?v=41',
  './music-catalog.js?v=41',
  './app.js?v=41',
  './illustrations/cover-gold-sketch.png',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('diary-2026-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/api/')) return;
  if (
    request.headers.has('range') ||
    url.pathname.includes('/music/') ||
    url.pathname.includes('/video/')
  ) {
    return;
  }

  const isNavigation = request.mode === 'navigate';
  const isImage = /\.(png|jpg|jpeg|webp|svg)$/i.test(url.pathname);

  if (isImage) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(request, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
      })
    );
    return;
  }

  const netReq = isNavigation ? new Request(request, { cache: 'no-cache' }) : request;

  event.respondWith(
    fetch(netReq)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(request).then((exact) => {
          if (exact) return exact;
          return caches.match(request, { ignoreSearch: true }).then((loose) => {
            if (loose) return loose;
            if (isNavigation) return caches.match('./index.html');
            return undefined;
          });
        })
      )
  );
});
