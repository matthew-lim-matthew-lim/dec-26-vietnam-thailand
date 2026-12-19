// Offline support for the trip site. The site's own files and trip data are fetched fresh when online
// (so new real times in Actual mode show up), and the last copy is used when offline or the network
// is very slow. Leaflet and map tiles already seen are kept for offline use.
const VERSION = 'trip-v3';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'assets/app.js', 'assets/style.css',
  'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png',
  ...['trip', 'budget', 'media', 'places', 'steps', 'tiktok', 'book', 'bags', 'actual', 'wear', 'spend'].map((f) => `data/${f}.json`),
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'];
const TILE_MAX = 1500;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== 'tiles').map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Fresh from the network; fall back to the saved copy when offline or after 6 seconds without an answer.
async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  const key = req.url.split('?')[0];
  const net = fetch(req, { cache: 'no-cache' }).then((r) => { if (r.ok) cache.put(key, r.clone()); return r; });
  const saved = await cache.match(key, { ignoreSearch: true });
  if (!saved) return net;
  return Promise.race([net.catch(() => saved), new Promise((res) => setTimeout(() => res(saved), 6000))]);
}
async function cacheFirst(req, name, max) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') {
    cache.put(req, r.clone());
    if (max) cache.keys().then((ks) => { if (ks.length > max) ks.slice(0, ks.length - max).forEach((k) => cache.delete(k)); });
  }
  return r;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) e.respondWith(networkFirst(req));
  else if (url.hostname === 'cdnjs.cloudflare.com') e.respondWith(cacheFirst(req, VERSION));
  else if (url.hostname.endsWith('tile.openstreetmap.org')) e.respondWith(cacheFirst(req, 'tiles', TILE_MAX));
});
