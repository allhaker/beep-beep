// Newest version when there is a network, the saved one when there is not.
const NAME='beep-beep', FILES=['./','index.html','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(NAME).then(k=>k.put(e.request,c));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
