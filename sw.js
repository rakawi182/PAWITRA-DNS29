const PREFIX = 'pawitra-';          // hanya cache berawalan ini yang dibaca/dihapus oleh SW ini
const CACHE = PREFIX + 'v31';
// Berkas data memakai ?v= yang sama dengan index.html. Data yang tidak berubah disalin dari cache lama (milik Pawitra saja), bukan diunduh ulang.
const DATA = ['./data-tex.js?v=31', './data-ix.js?v=31', './data-mikro.js?v=33', './data-dem.js?v=31', './data-rbi.js?v=32', './data-ndmi.js?v=1'];
const LOCAL = ['./index.html', './manifest.webmanifest', './favicon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
const CDN = ['build/three.min.js', 'examples/js/controls/OrbitControls.js', 'examples/js/lines/LineSegmentsGeometry.js', 'examples/js/lines/LineMaterial.js', 'examples/js/lines/LineSegments2.js'].map(p => 'https://cdn.jsdelivr.net/npm/three@0.128.0/' + p);

// Cari berkas di cache Pawitra versi lama (BUKAN seluruh cache di domain).
async function findOld(u) {
  for (const k of await caches.keys()) {
    if (!k.startsWith(PREFIX) || k === CACHE) continue;
    const old = await caches.open(k);
    let hit = await old.match(u);
    if (!hit && k === PREFIX + 'v10') hit = await old.match(u.split('?')[0]);
    if (hit) return hit;
  }
}

async function putData(c, u) {
  const hit = await findOld(u);
  if (hit) await c.put(u, hit);
  else await c.add(new Request(u, { cache: 'reload' }));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.allSettled(LOCAL.map(u => c.add(new Request(u, { cache: 'reload' }))));
    for (const u of DATA) { try { await putData(c, u); } catch (_) {} }
    await Promise.allSettled(CDN.map(async u => { const r = await fetch(u, { mode: 'cors' }); if (r.ok) await c.put(u, r); }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Cache-first: aplikasi ±41 MB tidak diunduh ulang tiap dibuka. Untuk rilis baru, ubah CACHE di atas.
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === location.origin;
  const cdn = u.hostname === 'cdn.jsdelivr.net' && u.pathname.includes('/three@0.128.0/');
  if (!same && !cdn) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const nav = r.mode === 'navigate';
    const hit = await c.match(nav ? './index.html' : r, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(r);
    if (res && (res.ok || res.type === 'opaque')) e.waitUntil(c.put(r, res.clone()).catch(() => {}));
    return res;
  })());
});
