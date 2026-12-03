const CACHE = 'tumbuh-paud-v11';
const SOUNDS = [
  './sounds/1_alif.mp3', './sounds/2_baa.mp3', './sounds/3_taa.mp3', './sounds/4_thaa.mp3',
  './sounds/5_jeem.mp3', './sounds/6_haa.mp3', './sounds/7_khaa.mp3', './sounds/8_daal.mp3',
  './sounds/9_zaal.mp3', './sounds/10_raa.mp3', './sounds/11_zaa.mp3', './sounds/12_seen.mp3',
  './sounds/13_sheen.mp3', './sounds/14_saad.mp3', './sounds/15_daad.mp3', './sounds/16_taah.mp3',
  './sounds/17_zhaa.mp3', './sounds/18_ain.mp3', './sounds/19_ghain.mp3', './sounds/20_faa.mp3',
  './sounds/21_qaaf.mp3', './sounds/22_kaaf.mp3', './sounds/23_laam.mp3', './sounds/24_meem.mp3',
  './sounds/25_noon.mp3', './sounds/26_haah.mp3', './sounds/27_waw.mp3', './sounds/28_hamzah.mp3',
  './sounds/29_laaa.mp3', './sounds/30_yaa.mp3'
];
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './css/paud-theme.css', './css/paud-ui.css', './css/paud-kenalan.css',
  './js/paud-konten.js', './js/paud-puzzle-data.js', './js/paud-quran.js', './js/paud-audio.js', './js/paud-app.js',
  './assets/icon.svg', './assets/scenes/kebun_paud.svg',
  ...SOUNDS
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
```[cite: 3]

---

