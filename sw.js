// Opens the app without internet. Pages come from the network first, so updates arrive by themselves.
const NAME = 'nanhe-qadam-2', FILES = ['./', 'index.html', 'privacy.html', 'delete.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('nanhe-qadam-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    e.respondWith(fetch(r).then((x) => { if (x.ok) { const y = x.clone(); e.waitUntil(caches.open(NAME).then((c) => c.put(r.mode === 'navigate' ? u.pathname : r, y))); } return x; })
      .catch(() => caches.match(r.mode === 'navigate' ? u.pathname : r, { ignoreSearch: true }).then((x) => x || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
  } else if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(r).then((x) => x || fetch(r).then((y) => { const z = y.clone(); e.waitUntil(caches.open(NAME).then((c) => c.put(r, z))); return y; })));
  }
});
