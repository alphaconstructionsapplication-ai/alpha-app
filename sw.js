const C='alpha-v5',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(e.request);
    const fresh=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(old){fresh.catch(()=>{});return old}
    return fresh;
  }));
});
