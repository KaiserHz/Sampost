// Uygulamanın internetsiz de açılabilmesi için dosyaları telefonda saklar.
// Kodu güncelleyince aşağıdaki sürüm numarasını bir artır (v1 → v2).
const ONBELLEK = 'adisyon-v1';
const KABUK = ['./', './index.html', './kafeler.js', './manifest.json', './ikon-192.png', './ikon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(KABUK)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(l => Promise.all(l.filter(k => k !== ONBELLEK).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const sakla = (istek, cevap) => {
  if (cevap && cevap.ok) { const k = cevap.clone(); caches.open(ONBELLEK).then(c => c.put(istek, k)); }
  return cevap;
};

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) {
    // Kendi dosyalarımız: önce internetten en yenisi, yoksa saklanan
    e.respondWith(fetch(e.request).then(r => sakla(e.request, r)).catch(() => caches.match(e.request, {ignoreSearch: true})));
  } else if (u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) {
    // Firebase kütüphanesi değişmez: önce saklanan
    e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => sakla(e.request, r))));
  }
});
