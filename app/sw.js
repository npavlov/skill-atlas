const cacheName='skills-atlas-studio-roadmap-v11';
const assets=['./','./index.html','./catalog.js','./atlas.js','./wheel.js','./studio.js','./studio.css','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(assets.map(path=>new Request(path,{cache:'reload'})));
 // Versions up to v8 had no update prompt, so replace them right away.
 if((await caches.keys()).some(name=>/^skills-atlas-studio-roadmap-v[1-8]$/.test(name)))await self.skipWaiting();
})()));
self.addEventListener('message',e=>{if(e.data==='activate')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('skills-atlas-studio-')&&name!==cacheName)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  const cached=await cache.match(e.request.mode==='navigate'?'./index.html':e.request);
  return cached||fetch(e.request);
 })());
});
