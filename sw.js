const key='mm-github-planners-8a349a72c1ef6d47'
const files=['/cove-daybloom/','/cove-daybloom/manifest.webmanifest','/cove-daybloom/icon-192.png','/cove-daybloom/icon-512.png','/cove-daybloom/icon-180.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith('mm-github-planners-')&&old!==key)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return
 if(!u.pathname.startsWith('/cove-daybloom/'))return
 const entry=['/cove-daybloom/','/cove-daybloom/install/','/cove-daybloom/cove/','/cove-daybloom/daybloom/'].includes(u.pathname.replace(/index\.html$/,''))?'/cove-daybloom/':u.pathname
 if(files.includes(entry))e.respondWith(caches.open(key).then(async c=>(await c.match(entry))||fetch(e.request)))
})
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(list=>list[0]?.focus()||clients.openWindow('/cove-daybloom/')))})
