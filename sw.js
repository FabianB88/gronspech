// Laadt direct uit het geheugen en haalt op de achtergrond de nieuwste versie op.
const C='gronspech-2',KERN=['./','manifest.webmanifest','icoon-192.png','icoon-512.png','icoon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(KERN)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gronspech-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||!(u.origin==location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
 const sleutel=e.request.mode=='navigate'?'./':e.request;
 e.respondWith(caches.open(C).then(async c=>{const oud=await c.match(sleutel);const nieuw=fetch(e.request).then(r=>{if(r.ok||r.type=='opaque')c.put(sleutel,r.clone());return r});
  if(oud){e.waitUntil(nieuw.catch(()=>{}));return oud}return nieuw}))});
