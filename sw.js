/* Service worker minimal — le dossier reste consultable hors-ligne */
var CACHE = "bforbank-prep-v2.7";
var ASSETS = [
  "./", "./index.html", "./parcoeur.html", "./audio.html", "./memo.html",
  "./assets/style.css", "./assets/style2.css", "./assets/style3.css",
  "./assets/d-parcoeur.js", "./assets/parcoeur.js",
  "./assets/d-livre.js", "./assets/livre.js",
  "./assets/d-meta.js", "./assets/d-pitches.js", "./assets/d-qa.js", "./assets/d-plus.js", "./assets/d-metier.js",
  "./assets/app.js", "./favicon.svg", "./manifest.webmanifest",
  "./demo.html", "./assets/demo.css", "./assets/demo-data.js", "./assets/demo.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS).catch(function () {}); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  /* réseau d'abord (le site reste à jour), cache en secours (hors-ligne) */
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return caches.match(req); })
  );
});
