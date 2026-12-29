/* Fresh Catch Air: newest version when there is signal, last good version when there is not */
const C='fca-2',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fca-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
  const net=fetch(new Request(self.registration.scope,{cache:'no-store'})).then(async x=>{if(x.ok){await c.put('./',x.clone());return x}throw 0});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.catch(()=>old),new Promise(s=>setTimeout(()=>s(old),5000))])})());return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||(u.origin===location.origin&&/\.(png|webmanifest|mp3)$/.test(u.pathname)))e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok||x.type==='opaque')c.put(r,x.clone());return x})())});
