// غيّر رقم الإصدار مع كل رفع جديد
const C='mudallisun-3',F=['./','index.html','app.webmanifest','icons/lens-180.png','icons/lens-192.png','icons/lens-512.png','icons/lens-mask-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mudallisun-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
// ملفات الموقع: من الشبكة أولاً، والمخزون عند انقطاعها. الخطوط: من المخزون أولاً
if(new URL(q.url).origin===location.origin)e.respondWith(fetch(q.mode==='navigate'?q:new Request(q,{cache:'no-cache'})).then(r=>put(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):Response.error()))));
else e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>put(q,r))))});
