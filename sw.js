const CACHE_VERSION = 'wichtel-sprung-v29';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  // Aktiviert den neuen Worker sofort, statt auf manuelles Schließen aller Tabs zu warten
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isHtmlNavigation =
    request.mode === 'navigate' ||
    request.destination === 'document' ||
    url.pathname.endsWith('/index.html');

  if (isHtmlNavigation) {
    // Network-First: frisches index.html holen, bei Offline-Betrieb Fallback aus Cache
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_VERSION);
        try {
          const fresh = await fetch(new Request(request, { cache: 'no-store' }));
          if (fresh && fresh.ok) {
            cache.put('./index.html', fresh.clone());
          }
          return fresh;
        } catch {
          return (
            (await caches.match(request)) ||
            (await caches.match('./index.html')) ||
            Response.error()
          );
        }
      })()
    );
    return;
  }

  // Statische Assets (Icons, Manifest, ggf. Audio/Bilder): Cache-First mit Hintergrund-Update
  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      const fetchPromise = fetch(request)
        .then(async (res) => {
          if (res && res.ok) {
            const cache = await caches.open(CACHE_VERSION);
            cache.put(request, res.clone());
          }
          return res;
        })
        .catch(() => null);

      return cached || (await fetchPromise) || Response.error();
    })()
  );
});

// cache bumped to v27
