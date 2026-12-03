const CACHE = 'tumbuh-paud-v10';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './css/paud-theme.css', './css/paud-ui.css', './css/paud-kenalan.css',
  './js/paud-konten.js', './js/paud-puzzle-data.js', './js/paud-quran.js', './js/paud-audio.js', './js/paud-app.js',
  './assets/icon.svg', './assets/scenes/kebun_paud.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Audio murattal & API Al-Qur'an: selalu langsung ke jaringan
  if (url.hostname.includes('everyayah.com') || url.hostname.includes('alquran.cloud')) return;
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && (url.origin === location.origin || url.hostname.includes('fonts.g'))) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
