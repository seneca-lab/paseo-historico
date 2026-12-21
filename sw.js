const VERSION='paseo-historico-core-5.1.0',PHOTOS='valladolid-fotos-v4';
const resources=['./','./index.html','./styles.css','./config.js','./datos.js','./app.js'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 await cache.addAll(resources.map(u=>new Request(u,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('paseo-historico-core-')&&key!==VERSION)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin==='https://upload.wikimedia.org'&&req.destination==='image'){
 e.respondWith((async()=>await (await caches.open(PHOTOS)).match(req)||fetch(req))());
 return;
 }
 url.search='';url.hash='';
 if(resources.includes(url.href)){
 e.respondWith((async()=>await (await caches.open(VERSION)).match(url.href)||fetch(req))());
 }
});
