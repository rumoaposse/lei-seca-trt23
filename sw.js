/* ==========================================================================
   Lei Seca Flash — Service Worker (PWA 100% Offline)
   ========================================================================== */

const CACHE_NAME = 'lei-seca-trt23-v4';
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/plan-140.js',
  './js/cf88-data.js',
  './js/bank-bloco1.js',
  './js/bank-blocos2a5.js',
  './js/bank-blocos6a10.js',
  './js/bank-fcc-hard.js',
  './js/generator.js',
  './js/storage.js',
  './js/cloud-sync.js',
  './js/app.js',
  './data/updates.json',
  './manifest.webmanifest',
  './icons/icon-48.png',
  './icons/icon-128.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
