const VERSION = "chronos-2";
const PAGES = ["/en", "/fr"];
const ASSETS = /^\/(data|textures|models|covers|maps|generated)\//;
const BUILD = /^\/_next\/static\//;
const BUILD_LIMIT = 260;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => Promise.allSettled(PAGES.map((page) => cache.add(page)))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== VERSION).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

async function store(request, response) {
  if (response.ok && response.status === 200) {
    const cache = await caches.open(VERSION);
    await cache.put(request, response.clone());
  }
  return response;
}

async function prune() {
  const cache = await caches.open(VERSION);
  const builds = (await cache.keys()).filter((request) => BUILD.test(new URL(request.url).pathname));
  await Promise.all(builds.slice(0, Math.max(0, builds.length - BUILD_LIMIT)).map((request) => cache.delete(request)));
}

async function fromBuild(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await store(request, await fetch(request));
  void prune();
  return response;
}

async function fromAssets(event) {
  const cached = await caches.match(event.request);
  const fresh = fetch(event.request).then((response) => store(event.request, response));
  if (!cached) return fresh;
  event.waitUntil(fresh.catch(() => undefined));
  return cached;
}

async function fromNetwork(request, pathname) {
  try {
    return await fetch(request);
  } catch (error) {
    const page = pathname.startsWith("/fr") ? "/fr" : "/en";
    const cached = await caches.match(page);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") event.respondWith(fromNetwork(request, url.pathname));
  else if (BUILD.test(url.pathname)) event.respondWith(fromBuild(request));
  else if (ASSETS.test(url.pathname)) event.respondWith(fromAssets(event));
});
