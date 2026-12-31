/* Auto-generated offline service worker for Hannah's Lisbon Guide (1.0.7) */
const CACHE_NAME = "lisbon-guidebook-1.0.7";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./maplibre-gl-worker.mjs",
  "./assets/alfama-sunset-gvnrGF8h.webp",
  "./assets/hotel-da-baixa-classic-room-CWob8k2T.jpg",
  "./assets/hotel-da-baixa-YHoKmypD.jpg",
  "./assets/lis-t1-arrivals-B_1IcUWd.svg",
  "./assets/lis-airport-overview-D_XdQvbX.svg",
  "./assets/index-CobCUmlZ.css",
  "./assets/index-C1WnC8Lq.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('lisbon-guidebook-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then((cached) => {
        if (cached) {
          return fetch(request)
            .then((response) => {
              if (response && response.ok) {
                const copy = response.clone();
                caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
              }
              return response;
            })
            .catch(() => cached);
        }
        return fetch(request);
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
