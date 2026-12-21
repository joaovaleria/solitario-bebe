const CACHE='solitario-bebe-v21';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./assets/foto-01.webp", "./assets/foto-02.webp", "./assets/foto-03.webp", "./assets/foto-04.webp", "./assets/foto-05.webp", "./assets/foto-06.webp", "./assets/foto-07.webp", "./assets/foto-08.webp", "./assets/foto-09.webp", "./assets/foto-10.webp", "./assets/foto-11.webp", "./assets/foto-12.webp", "./assets/foto-13.webp", "./assets/foto-14.webp", "./assets/foto-15.webp", "./assets/foto-16.webp", "./assets/foto-17.webp", "./assets/foto-18.webp", "./assets/foto-19.webp", "./assets/foto-20.webp", "./assets/foto-21.webp", "./assets/foto-22.webp", "./assets/foto-23.webp", "./assets/foto-24.webp", "./assets/foto-25.webp", "./assets/foto-26.webp", "./assets/foto-27.webp", "./assets/foto-28.webp", "./assets/foto-29.webp", "./assets/foto-30.webp", "./assets/foto-31.webp", "./assets/foto-32.webp", "./assets/foto-33.webp", "./assets/foto-34.webp", "./assets/foto-35.webp", "./assets/foto-36.webp", "./assets/foto-37.webp", "./assets/foto-38.webp", "./assets/foto-39.webp", "./assets/foto-40.webp", "./assets/foto-41.webp", "./assets/foto-42.webp", "./assets/foto-43.webp", "./assets/foto-44.webp", "./assets/foto-45.webp", "./assets/foto-46.webp", "./assets/foto-47.webp", "./assets/foto-48.webp", "./assets/foto-49.webp", "./assets/foto-50.webp", "./assets/foto-51.webp", "./assets/foto-52.webp"];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', event => {
 if (event.request.method !== 'GET') return;
 const url = new URL(event.request.url);
 const appShell = url.pathname.endsWith('/index.html') || url.pathname.endsWith('/sw.js') || url.pathname.endsWith('/manifest.webmanifest') || url.pathname.endsWith('/');
 if (appShell) {
   event.respondWith(fetch(event.request).then(response => {
     if (response.ok) caches.open(CACHE).then(cache => cache.put(event.request,response.clone()));
     return response;
   }).catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html'))));
   return;
 }
 event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
   if (response.ok) caches.open(CACHE).then(cache => cache.put(event.request,response.clone()));
   return response;
 }).catch(() => caches.match('./index.html'))));
});
