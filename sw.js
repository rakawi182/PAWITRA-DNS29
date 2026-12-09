const CACHE='pawitra-v10';
const LOCAL=['./index.html','./data-tex.js','./data-ix.js','./data-mikro.js','./data-dem.js','./data-rbi.js','./manifest.webmanifest','./favicon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
const CDN=['build/three.min.js','examples/js/controls/OrbitControls.js','examples/js/lines/LineSegmentsGeometry.js','examples/js/lines/LineMaterial.js','examples/js/lines/LineSegments2.js'].map(p=>'https://cdn.jsdelivr.net/npm/three@0.128.0/'+p);
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(LOCAL);
await Promise.allSettled(CDN.map(async u=>{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Cache-first: the ~41 MB app is not re-downloaded on every launch. To ship an update, change CACHE above.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
const same=u.origin===location.origin,cdn=u.hostname==='cdn.jsdelivr.net'&&u.pathname.includes('/three@0.128.0/');if(!same&&!cdn)return;
e.respondWith((async()=>{const c=await caches.open(CACHE),nav=r.mode==='navigate';
const hit=await c.match(nav?'./index.html':r,{ignoreSearch:true});if(hit)return hit;
const res=await fetch(r);if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res})())});
