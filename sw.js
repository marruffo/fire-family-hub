const KEY='fire-family-v13';
const FILES=['./','index.html','icon.svg','manifest.webmanifest','news.json'];
const keys=new Set(FILES.map(f=>new URL(f,self.registration.scope).pathname));
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(KEY);await cache.addAll(FILES.map(file=>new Request(new URL(file,self.registration.scope),{cache:'no-store'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('fire-family-')&&k!==KEY)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.method!=='GET'||!u.href.startsWith(self.registration.scope)||(!keys.has(u.pathname)&&event.request.mode!=='navigate'))return;
const key=event.request.mode==='navigate'?new URL('./',self.registration.scope).href:u.origin+u.pathname;
event.respondWith((async()=>{const cache=await caches.open(KEY);try{const response=await fetch(event.request,{cache:'no-store'});if(!response.ok)throw Error('Network response unavailable');await cache.put(key,response.clone());return response}catch{return (await cache.match(key))||Response.error()}})());
});
