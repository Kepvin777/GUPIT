const CACHE_NAME = "gupit-offline-v1";
const APP_SHELL = [
  "/",
  "/password-checker",
  "/kabar/pembuatan-aquaponik-limbah",
  "/kabar/posyandu-balita-gupit",
  "/kabar/pelatihan-canva-uajy",
  "/kabar/musyawarah-kkn-karang-taruna-gupit",
  "/api/articles",
  "/api/events",
  "/manifest.webmanifest",
  "/images/logo-gunungkidul.png",
  "/images/gupit-pemandangan-asli.jpeg",
  "/images/aquaponik-limbah-gupit.jpeg",
  "/images/posyandu-balita.jpeg",
  "/images/pelatihan-canva-uajy.jpeg",
  "/images/musyawarah-karang-taruna-gupit.jpeg"
];

async function precacheApp() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(APP_SHELL);
  const pages = APP_SHELL.filter((path) => path === "/" || path === "/password-checker" || path.startsWith("/kabar/"));
  const assets = new Set();
  await Promise.all(pages.map(async (path) => {
    const response = await fetch(path);
    const html = await response.text();
    for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      const asset = match[1];
      if (asset.startsWith("/_next/") || asset.startsWith("/images/") || asset.startsWith("/icons/")) assets.add(asset);
    }
  }));
  await cache.addAll([...assets]);
}

self.addEventListener("install", (event) => {
  event.waitUntil(precacheApp().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
          return response;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match("/")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
