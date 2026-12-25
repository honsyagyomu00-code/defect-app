const TEST=new URL(self.registration.scope).pathname.includes('/v12-test/');const C=TEST?'defect-test-v1211':'defect-v1211';const SHELL=['./','./index.html','./manifest.json','./pdfjs/pdf.min.mjs','./pdfjs/pdf.worker.min.mjs'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(TEST?/^defect-test-v\d+$/:/^defect-v\d+$/).test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;const manifest=new URL(e.request.url).pathname===new URL('./manifest.json',self.registration.scope).pathname;
 if(e.request.mode==='navigate'||manifest){e.respondWith(caches.open(C).then(c=>fetch(e.request,manifest?{cache:'reload'}:undefined).then(r=>{if(r.ok){let copy=r.clone();c.put(e.request,copy).catch(()=>{})}return r}).catch(async()=>await c.match(e.request)||(manifest?await c.match(new URL('./manifest.json',self.registration.scope)):await c.match(new URL('./index.html',self.registration.scope))))))}
 else e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))
});
