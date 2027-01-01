// Fail game: rangkaian dahulu supaya kemas kini sampai, simpanan bila tiada internet. Fon: simpanan dahulu.
const SIMPAN = 'pintar-bm-v1';
const ASAS = ['./', 'suara.mp3', 'manifest.webmanifest', 'ikon/ikon-192.png'];
const LUAR = ['fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(SIMPAN).then((c) => Promise.allSettled(ASAS.map((u) => c.add(new Request(u, { cache: 'no-cache' })))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('pintar-bm-') && n !== SIMPAN).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || q.headers.has('range')) return;
  const simpan = (r) => { if (r.ok || r.type === 'opaque') { const s = r.clone(); e.waitUntil(caches.open(SIMPAN).then((c) => c.put(q, s))); } return r; };
  if (LUAR.includes(u.hostname)) e.respondWith(caches.match(q).then((r) => r || fetch(q).then(simpan)));
  else if (u.origin === location.origin && u.href.startsWith(self.registration.scope)) e.respondWith(fetch(q, { cache: 'no-cache' }).then(simpan).catch(() => caches.match(q, { ignoreSearch: true }).then((r) => r || (q.mode === 'navigate' ? caches.match('./') : undefined)).then((r) => r || Response.error())));
});
