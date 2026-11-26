// Network first: when online you always get the newest version you uploaded.
// When offline, the last version you opened still works.
// The version comes from index.html (sw.js?v=1.0), so you only change it there.
const VERSION = new URL(location.href).searchParams.get('v') || '0';
const CACHE = 'archivedmoments-v' + VERSION;
const FILES = ['./', './index.html', './manifest.json', './logo.png', './spade.png', './am.png', './wordmark.png', './shutter-icon.png', './wood.jpg', './paper.jpg', './metal.jpg', './curtain.jpg', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // fonts etc. go straight to the network
  // no-cache: always ask GitHub if there's a newer copy (ignores the 10-minute browser cache)
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
      .then(res => {
        if (!res.ok) throw new Error('bad response');
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
