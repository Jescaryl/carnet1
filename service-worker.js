const CACHE_NAME = 'carnet-v1';
const urlsToCache = [
  '/', '/index.html', '/login.html', '/registro.html', '/inicio.html',
  '/crear-carnet.html', '/carnet.html', '/actualizar-carnet.html',
  '/admin.html', '/asignar-rol.html', '/style.css', '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});

self.addEventListener('fetch', (event) => {
  event.respondWith(caches.match(event.request).then(response => response || fetch(event.request)));
});