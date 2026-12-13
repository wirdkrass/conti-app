// automatisch erzeugt
const CACHE = "conti-9c0a97fa903b";
const ASSETS = ["./","./apple-touch-icon.png","./assets/html2canvas-DF5_Qmse.js","./assets/index-DspCWWaG.css","./assets/index-DzJk6Fmn.js","./assets/index.es-DnFQXbzW.js","./assets/jspdf.es.min-BojBImzR.js","./assets/jspdf.plugin.autotable-DcgAsE-b.js","./assets/purify.es-BE41VYJF.js","./icon-192.png","./icon-512-maskable.png","./icon-512.png","./index.html","./manifest.webmanifest"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("conti-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") { e.respondWith(fetch(r).then((res) => res.ok ? res : caches.match("./")).catch(() => caches.match("./"))); return; }
  e.respondWith(caches.match(r).then((hit) => hit || fetch(r)));
});
