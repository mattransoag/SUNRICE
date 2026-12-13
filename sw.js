const key = "sunrice-demo-4.1.0";
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) =>
        c.addAll([
          "./",
          "./index.html",
          "./v2.js",
          "./price.js",
          "./guides.js",
          "./pdf-engine.js",
          "./catalog/page0.webp",
          "./catalog/page1.webp",
          "./catalog/page2.webp",
          "./catalog/page3.webp",
          "./sun.svg",
          "./manifest.webmanifest",
        ]),
      )
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("sunrice-demo-") && k !== key)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (e) => {
  if (
    e.request.method !== "GET" ||
    !e.request.url.startsWith(self.registration.scope)
  )
    return;
  e.respondWith(
    fetch(e.request).catch(() =>
      caches.open(key).then((c) => c.match(e.request, { ignoreSearch: true })),
    ),
  );
});
