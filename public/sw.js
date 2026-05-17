/* JobSwipe Phase 4 — minimal offline shell. Expand with Serwist/workbox when needed. */
const CACHE = "jobswipe-static-v2";
const PRECACHE = ["/offline"];

/** Never cache Next.js build chunks or API routes — avoids stale HMR/module graphs. */
function shouldBypassCache(url) {
  const path = url.pathname;
  return (
    path.startsWith("/_next/") ||
    path.startsWith("/api/") ||
    path.includes("__nextjs")
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
      .catch(() => undefined),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key !== CACHE) return caches.delete(key);
            return undefined;
          }),
        ),
      )
      .then(() => self.clients.claim())
      .catch(() => undefined),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (shouldBypassCache(url)) {
    event.respondWith(fetch(request));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) return res;
          throw new Error("offline");
        })
        .catch(() =>
          caches.match("/offline").then((cached) => cached || fetch("/offline")),
        ),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((res) => {
        if (!res.ok || shouldBypassCache(url)) return res;
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
        return res;
      });
    }),
  );
});
