const CACHE_NAME = 'love-app-v12';
const urlsToCache = [
    '/',
    '/index.html',
    '/newyear.html',
    '/manifest.json',
    '/icon-192.png',
    '/icon-512.png'
];

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(urlsToCache)));
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(names => Promise.all(
            names.map(n => n !== CACHE_NAME ? caches.delete(n) : null)
        ))
    );
    self.clients.claim();
});

self.addEventListener('fetch', event => {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
