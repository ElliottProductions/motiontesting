// Offline cache for Data Hall 3D. Bump VERSION after you change any file.
const VERSION='datahall3d-v48';
const CORE=['./','index.html','atlas.jpg','screen.mp4','badge1.png','badge2.png','badge3.png','badge4.png','badge5.png','body.png','device.png','device_glow.png','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy))}return res}).catch(()=>hit)))});
