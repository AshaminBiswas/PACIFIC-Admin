// Pacific Admin PWA Service Worker
const CACHE_NAME = 'pacific-admin-pwa-v4';
const PRECACHE_URLS = [
  '/manifest.json',
  '/tab-logo.png',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(PRECACHE_URLS).catch((err) => {
          console.warn('[PWA SW] Pre-caching partial failure:', err);
        });
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Only handle HTTP/HTTPS GET requests
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith('http')) return;

  const url = new URL(event.request.url);

  // Only intercept same-origin requests; let external APIs/CDNs/Supabase bypass SW completely
  if (url.origin !== self.location.origin) {
    return;
  }

  // Never intercept Vite development HMR, internal modules, hashed build assets, or WebSockets
  if (
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/assets/') ||
    url.pathname === '/sw.js' ||
    url.searchParams.has('token') ||
    url.searchParams.has('t') ||
    url.searchParams.has('import') ||
    url.pathname.includes('hot-update')
  ) {
    return;
  }

  // Skip caching API requests or dynamic server routes
  if (url.pathname.startsWith('/api') || url.pathname.includes('/rest/v1/')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        const contentType = networkResponse.headers.get('content-type') || '';
        const isStaticAsset =
          event.request.destination === 'image' ||
          event.request.destination === 'font';

        // Never cache HTML responses under non-document asset URLs (prevents MIME-type poisoning)
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          isStaticAsset &&
          !contentType.includes('text/html')
        ) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache).catch(() => {});
          });
        }
        return networkResponse;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(event.request);
        if (cachedResponse) {
          return cachedResponse;
        }
        return new Response('', { status: 504, statusText: 'Gateway Timeout' });
      })
  );
});
