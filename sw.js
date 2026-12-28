// Service worker: permite instalar la página como app y la abre aunque la señal sea débil.
const CACHE = 'applynet-v10';
const BASE = ['./', 'index.html', 'css/estilos.css', 'js/planes.js', 'js/app.js', 'icons/logo-navy.png', 'icons/icon-192.png', 'manifest.webmanifest', 'pagar.html', 'politica-privacidad.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
// Primero la red (para tener siempre precios al día); si no hay señal, la copia guardada.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
