let cacheName = "grade4-science-v2";
const ready = fetch("./config.json")
  .then((res) => res.json())
  .then((cfg) => {
    cacheName = (cfg.app && cfg.app.cacheName) || cacheName;
  })
  .catch(() => {});

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    ready.then(() =>
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((key) => key !== cacheName)
              .map((key) => caches.delete(key)),
          ),
        )
        .then(() => self.clients.claim()),
    ),
  );
});
self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    !event.request.url.startsWith(self.location.origin)
  )
    return;
  const path = new URL(event.request.url).pathname;
  const live =
    /\.(html|js|css|json)$/.test(path) || event.request.mode === "navigate";
  event.respondWith(
    ready.then(() =>
      live
        ? fetch(event.request)
            .then((res) => {
              const copy = res.clone();
              caches
                .open(cacheName)
                .then((cache) => cache.put(event.request, copy));
              return res;
            })
            .catch(() => caches.match(event.request))
        : caches.match(event.request).then(
            (hit) =>
              hit ||
              fetch(event.request).then((res) => {
                const copy = res.clone();
                caches
                  .open(cacheName)
                  .then((cache) => cache.put(event.request, copy));
                return res;
              }),
          ),
    ),
  );
});
