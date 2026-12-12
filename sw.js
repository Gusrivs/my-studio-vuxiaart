const C='mi-estudio-v1';
const LOCAL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const CDN=["https://fonts.googleapis.com/css2?family=Quicksand:wght@500;700&display=swap", "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,500,0..1,0&icon_names=add,auto_awesome,brush,calculate,calendar_month,chat,check_circle,chevron_left,chevron_right,close,content_cut,diamond,directions_bus,eco,edit,event,favorite,help,home,insights,local_florist,palette,payments,restaurant,savings,school,science,settings,shopping_bag,shopping_cart,spa,star,swap_horiz,water_drop&display=block", "https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js", "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js", "https://cdn.jsdelivr.net/npm/htm@3.1.1/dist/htm.umd.js"];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll([...LOCAL,...CDN]);
for(const u of CDN.filter(u=>u.includes('fonts.googleapis'))){const css=await(await c.match(u,{ignoreVary:true})).text();await c.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))}
await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mi-estudio-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
const guardar=r=>{if(r.ok){const copia=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,copia)))}return r};
if(u.origin===location.origin)e.respondWith(fetch(q,{cache:'no-cache'}).then(guardar).catch(async()=>await caches.match(q,{ignoreSearch:true})||(q.mode==='navigate'?caches.match('index.html'):Response.error())));
else if(/^(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com)$/.test(u.hostname))e.respondWith(caches.match(q,{ignoreVary:true}).then(r=>r||fetch(q).then(guardar)))});
