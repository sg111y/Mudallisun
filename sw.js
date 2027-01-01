const C='mudallisun-2',F=['./','index.html','manifest.webmanifest','icons/zubda-192.png','icons/zubda-512.png','icons/zubda-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mudallisun-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const save=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(save)))});
