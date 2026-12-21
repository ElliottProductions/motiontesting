// Offline cache for Data Hall 3D. Bump VERSION after you change any file.
const VERSION='datahall3d-v198';
const CORE=['./','index.html','atlas.jpg','screen.mp4','tower.png','towerdoor.png','bunker.png','bunker_plain.png','fern.png','forestfloor.png','forest.jpg','radio2.png','robot.png','robot1.png','robot2.png','robot3.png','robot4.png','robotL.png','heli.png','man.png','radio.png','elevext.jpg','elevdoor.jpg','elevin.jpg','song.mp3','bush.png','intro.mp3','calhand.jpg','badge1.png','badge2.png','badge3.png','badge4.png','badge5.png','body.png','device.png','device_glow.png','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  // the game page itself: always fetch the newest when online, fall back to the saved copy offline
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match(e.request).then(h=>h||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy))}return res}).catch(()=>hit)))});
