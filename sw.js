const CACHE = 'science-lab-v188';
/* v183: التثبيت لا ينتظر تحميل كل الملفات (كان يعلّق التفعيل على
   شبكة بطيئة فيبقى الهاتف على النسخة القديمة). نواة صغيرة فقط،
   وباقي الملفات تُخزَّن عند جلبها في fetch. */
const CORE = ['./', './index.html'];
function withTimeout(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
}
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(
    CORE.map(f => withTimeout(fetch(new Request(f, { cache: 'reload' })), 8000)
      .then(r => { if (r.ok) return c.put(f, r); })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('/videos/')) return;
  const sameOrigin = new URL(e.request.url).origin === location.origin;
  const net = fetch(e.request, { cache: e.request.mode === 'navigate' ? 'no-store' : 'no-cache' })
    .then(r => {
      if (r.ok && sameOrigin) {
        const c = r.clone();
        caches.open(CACHE).then(x => x.put(e.request, c)).catch(() => {});
      }
      return r;
    });
  e.respondWith(withTimeout(net, e.request.mode === 'navigate' ? 6000 : 10000)
    .catch(() => caches.match(e.request, { ignoreSearch: true })
      .then(h => h || net)
      .catch(() => caches.match('./index.html'))));
});
