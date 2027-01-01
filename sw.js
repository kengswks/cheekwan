const KEEP='cheekwan';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(KEEP).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const old=()=>caches.match(e.request,{ignoreSearch:true});
  const fresh=fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(KEEP).then(c=>c.put(e.request,copy))}return r});
  const slow=new Promise(ok=>setTimeout(ok,4000)).then(old).then(r=>r||fresh);
  e.respondWith(Promise.race([fresh,slow]).catch(()=>old().then(r=>r||Response.error())));
});
