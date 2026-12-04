// Coquille en cache ; réseau d'abord (en contournant le cache HTTP de GitHub Pages) pour recevoir vite les mises à jour.
// Les analyses exigent Internet : hors ligne, l'application s'ouvre et met les photos en file d'attente.
const CACHE = "sene-shell-v12";
const SHELL = ["./", "./index.html", "./app.js", "./style.css", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const key = u.pathname.endsWith("/") ? "./" : e.request;      // ignore ?v= et ?action=
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; })
    .catch(() => caches.match(key, { ignoreSearch: true }).then(r => r || caches.match("./index.html"))));
});
