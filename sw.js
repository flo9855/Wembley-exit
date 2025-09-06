self.addEventListener('install', e => {
  e.waitUntil(caches.open('wep-v1').then(c => c.addAll(['./','./index.html','./manifest.webmanifest'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
