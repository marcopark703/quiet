/* QUIET v0.1 — 최소 오프라인 셸 (정적 파일 캐시) */
const CACHE = 'quiet-v0.10-10';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/quiet-emblem-gold.png?v=1',
  './favicon-32.png?v=2',
  './favicon-64.png?v=2',
  './quiet-icon-192.png?v=1',
  './quiet-icon-512.png',
  './quiet-og.png?v=1',
  './assets/zen-bowl-real.mp3?v=4',
  './assets/base-temple.mp3?v=1',
  './assets/top-temple-bowl.mp3?v=1',
  './assets/base-kyoto.mp3?v=2',
  './assets/top-kyoto-chimes.mp3?v=1',
  './assets/top-kyoto-birdsong.mp3?v=2',
  './assets/base-nordic.mp3?v=2',
  './assets/top-nordic-rain.mp3?v=1',
  './assets/base-teahouse.mp3?v=2',
  './assets/mid-teahouse-murmur.mp3?v=1',
  './assets/base-victoria.mp3?v=1',
  './assets/base-yeosu.mp3?v=1',
  './assets/theme-korean-temple.jpg',
  './assets/theme-kyoto-garden.jpg',
  './assets/theme-nordic-lake.jpg',
  './assets/theme-night-teahouse.jpg',
  './assets/theme-victoria-fireplace.jpg',
  './assets/theme-yeosu-ocean.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 페이지 이동은 네트워크 우선, 실패 시 캐시된 index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 같은 출처 정적 파일은 캐시 우선
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }))
    );
  }
});
