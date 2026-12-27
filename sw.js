// Keeps the app itself on the device, so it opens with no internet. Your writing is never cached here.
// The page comes from the internet when that answers quickly, so an update shows the first time; otherwise from this device.
const C='randoms-3',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','fonts/figtree.woff2','fonts/literata.woff2','fonts/literata-i.woff2','fonts/tight.woff2','fonts/hepta.woff2','fonts/jost.woff2','fonts/bodoni.woff2','fonts/anybody.woff2','fonts/barlow.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('randoms-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk'))return;
 const nav=e.request.mode==='navigate',key=nav?'./':e.request;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key),net=fetch(nav?new Request('./',{cache:'no-cache'}):e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(!old)return net;
  const kept=net.catch(()=>{});e.waitUntil(kept);if(!nav)return old;
  const r=await Promise.race([kept,new Promise(y=>setTimeout(y,1500))]);return r?.ok?r:old}))});
