// Versión del caché
const CACHE_NAME = 'el-callejon-inventory-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/manifest.json',
    '/icon-192.png' // Asegúrate de que esta imagen exista
    // Puedes añadir más recursos si los tienes, como icon-512.png
];

// Evento de instalación: Almacena los recursos en caché
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Cache abierto');
                return cache.addAll(urlsToCache);
            })
    );
});

// Evento fetch: Sirve recursos desde el caché si están disponibles, de lo contrario, de la red
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Cache hit - devuelve la respuesta
                if (response) {
                    return response;
                }
                // Si no está en caché, intenta obtenerlo de la red
                return fetch(event.request);
            })
    );
});

// Evento activate: Limpia cachés antiguos
self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
