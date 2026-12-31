/* Offline-Cache für die Etiketten-App. Bei jeder neuen Version CACHE_VERSION erhöhen. */
const CACHE_VERSION = 'etikettengenerator-v4.6.0';
const PRECACHE = [
    "./",
    "css/app.css",
    "css/cw-look.css",
    "css/fonts.css",
    "fonts/barlow-condensed-latin-600-normal.woff",
    "fonts/barlow-condensed-latin-600-normal.woff2",
    "fonts/barlow-condensed-latin-700-normal.woff",
    "fonts/barlow-condensed-latin-700-normal.woff2",
    "fonts/barlow-condensed-latin-800-normal.woff",
    "fonts/barlow-condensed-latin-800-normal.woff2",
    "fonts/chakra-petch-latin-600-normal.woff",
    "fonts/chakra-petch-latin-600-normal.woff2",
    "fonts/chakra-petch-latin-700-normal.woff",
    "fonts/chakra-petch-latin-700-normal.woff2",
    "fonts/roboto-latin-400-normal.woff2",
    "fonts/roboto-latin-500-normal.woff2",
    "fonts/roboto-latin-700-normal.woff2",
    "fonts/inter-latin-400-normal.woff",
    "fonts/inter-latin-400-normal.woff2",
    "fonts/inter-latin-500-normal.woff",
    "fonts/inter-latin-500-normal.woff2",
    "fonts/inter-latin-600-normal.woff",
    "fonts/inter-latin-600-normal.woff2",
    "fonts/inter-latin-700-normal.woff",
    "fonts/inter-latin-700-normal.woff2",
    "fonts/inter-latin-800-normal.woff",
    "fonts/inter-latin-800-normal.woff2",
    "fonts/inter-latin-900-normal.woff",
    "fonts/inter-latin-900-normal.woff2",
    "fonts/jetbrains-mono-latin-500-normal.woff",
    "fonts/jetbrains-mono-latin-500-normal.woff2",
    "fonts/jetbrains-mono-latin-700-normal.woff",
    "fonts/jetbrains-mono-latin-700-normal.woff2",
    "fonts/jetbrains-mono-latin-800-normal.woff",
    "fonts/jetbrains-mono-latin-800-normal.woff2",
    "fonts/montserrat-latin-800-normal.woff2",
    "fonts/oswald-latin-600-normal.woff",
    "fonts/oswald-latin-600-normal.woff2",
    "fonts/oswald-latin-700-normal.woff",
    "fonts/oswald-latin-700-normal.woff2",
    "fonts/share-tech-mono-latin-400-normal.woff",
    "fonts/share-tech-mono-latin-400-normal.woff2",
    "icons/apple-touch-icon.png",
    "icons/cw-hero.webp",
    "icons/cw-logo.png",
    "icons/favicon-32.png",
    "icons/icon-192.png",
    "icons/icon-512.png",
    "icons/icon-maskable-512.png",
    "index.html",
    "js/look.js",
    "manifest.webmanifest",
    "vendor/opentype.min.js",
    "vendor/qrcode.js",
];

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
    // Seite selbst: erst Netz (für Updates), sonst Cache. Alles andere: erst Cache.
    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req).then(res => {
                const copy = res.clone();
                caches.open(CACHE_VERSION).then(c => c.put('./', copy));
                return res;
            }).catch(() => caches.match('./'))
        );
        return;
    }
    event.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
