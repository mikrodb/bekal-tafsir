// Membuat aplikasi tetap bisa dibuka tanpa internet.
// Saat online mengambil versi terbaru; saat offline atau lambat (3 detik) memakai salinan di HP.
// Catatan pengguna tidak disimpan di sini, melainkan di localStorage.
const CACHE = "bekal-tafsir-v1";
const BERKAS = ["./", "index.html", "style.css", "data.js", "app.js", "manifest.webmanifest", "ikon-180.png", "ikon-192.png", "ikon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BERKAS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("bekal-tafsir-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const jaringan = fetch(e.request, { cache: "no-cache" }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  });
  e.waitUntil(jaringan.catch(() => {}));
  e.respondWith((async () => {
    const salinan = await caches.match(e.request, { cacheName: CACHE, ignoreSearch: true });
    if (!salinan) return jaringan;
    const lambat = new Promise(ok => setTimeout(ok, 3000, salinan.clone()));
    return Promise.race([jaringan.catch(() => salinan), lambat]);
  })());
});
