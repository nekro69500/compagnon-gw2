// Toujours la dernière version quand il y a du réseau ; la copie gardée ne sert que hors connexion ou si le site ne répond pas.
const C='compagnon-v1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','vendor/leaflet.js','vendor/leaflet.css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(registration.scope).pathname))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith((async()=>{const c=await caches.open(C);const net=fetch(e.request).then(r=>{if(r.ok&&!u.search)c.put(key,r.clone());return r});
    try{return await Promise.race([net,new Promise((_,no)=>setTimeout(()=>no(new Error('lent')),8000))])}catch(x){const m=await c.match(key,{ignoreSearch:true});return m||net}})())});
