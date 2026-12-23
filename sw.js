// le planner marche sans internet après la première ouverture
const V='mon-annee-ddcc6a4cb1',L=["./", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "app.bin?v=ddcc6a4cb1"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mon-annee-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!u.pathname.endsWith(".html")){const k=r.clone();caches.open(V).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./')));
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
