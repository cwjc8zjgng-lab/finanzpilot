const CACHE='finanzpilot-static-v2-20261230';
const assets=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(async cache=>{for(const asset of assets)await cache.add(new Request(asset,{cache:'reload'}))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('finanzpilot-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function network(request){const response=await fetch(request);if(response.ok){try{let cache=await caches.open(CACHE);await cache.put(request,response.clone())}catch(e){}}return response}
self.addEventListener('fetch',event=>{const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(event.request.mode==='navigate'){event.respondWith(network(event.request).catch(async()=>await caches.match(event.request)||await caches.match('./index.html')||Response.error()));return}
 event.respondWith(network(event.request).catch(async()=>await caches.match(event.request)||Response.error()));
});
