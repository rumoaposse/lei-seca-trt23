/* ==========================================================================
   Lei Seca TRT 23 — Service Worker (Network-First com fallback offline)
   Garante que iPhone e PC recebam atualizações imediatas quando online
   ========================================================================== */

const CACHE_NAME = 'lei-seca-trt23-v8';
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
  './js/bank-tec-priority.js',
  './js/bank-expansion-fcc.js',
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
  const url = new URL(event.request.url);
  // Nunca intercepta chamadas à API do GitHub (sincronização na nuvem)
  if (url.origin !== self.location.origin) return;

  // Network-First: tenta rede primeiro (sempre atualizado), cai para cache se offline
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
  );
});
