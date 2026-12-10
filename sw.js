self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('spacetour-v1').then((cache) => cache.addAll(['./', './index.html', './style.css', './javascript.js']))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});