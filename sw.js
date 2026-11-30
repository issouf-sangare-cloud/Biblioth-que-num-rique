/* sw.js — généré avec index.html (build mx310e78) : publier les DEUX fichiers ensemble */
const V="biblio-mx310e78";
const PRE=["./","index.html","manifest.webmanifest"];
const CDN=["https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js","https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(async c=>{await Promise.all(PRE.map(u=>c.add(u).catch(()=>{})));await Promise.all(CDN.map(u=>fetch(u,{mode:"no-cors"}).then(r=>c.put(u,r)).catch(()=>{})))}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=(r,x)=>{if(x&&(x.ok||x.type==="opaque")){const c=x.clone();caches.open(V).then(ch=>ch.put(r,c))}return x};
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(r.mode==="navigate"||u.pathname.endsWith("/index.html")||u.pathname.endsWith(".json")){e.respondWith(fetch(r).then(x=>keep(r,x)).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>keep(r,x))))});
