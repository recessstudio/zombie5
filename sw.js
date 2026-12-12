// 인터넷이 되면 항상 최신판, 안 되면 저장해 둔 것을 보여 줘요
const C='zs5-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(C).then(k=>k.put(r,c)).catch(()=>{});return res;}).catch(()=>caches.match(r)));
});
