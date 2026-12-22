const CACHE = 'science-lab-v177';
const FILES = ['./', './index.html', './1-1-4-31-main.js', './main.css', './ui-pro.css', './ui-pro.js', './ui-icons.js', './manifest.webmanifest',
'./design-sample.css?v=7', './grade8-native.css?v=6', './lab-map.css?v=12', './design-sample.js?v=17', './grade8-native.js?v=57', './question-bank8.css?v=1', './grade8/question-bank8-data.js?v=3', './question-bank8.js?v=10', './lab-back.js?v=3', './grade7-native.css?v=1', './grade7-native.js?v=8', './grade7/science7-data.js?v=1', './grade7/islamic7-data.js?v=1', './grade8/math8-data.js?v=1', './grade8/math8-exercises.js?v=1', './grade8/arabic8-data.js?v=2', './grade8/english8-data.js?v=8', './grade8/geography8-data.js?v=6', './grade8/history8-data.js?v=4', './grade8/computer8-sim.css?v=1', './grade8/computer8-data.js?v=4', './grade8/computer8-sim.js?v=1',
'./grade8/islamic8-data.js?v=7', './grade8/quran8-data.js?v=6', './grade8/quran8-ahkam.js?v=1', './grade8/quran8-talqeen.js?v=15', './grade8/science8-videos.js?v=1',
'./icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => fetch(new Request(f, { cache: 'reload' })).then(r => { if (r.ok) return c.put(f, r); })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('/videos/')) return;
  e.respondWith(fetch(e.request, { cache: e.request.mode === 'navigate' ? 'no-store' : 'no-cache' }).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || caches.match('./index.html'))));
});
