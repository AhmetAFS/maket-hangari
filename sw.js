/* M WAR çevrimdışı önbelleği: ilk açılıştan sonra internet olmadan çalışır. Hiçbir veri gönderilmez.
   V, index.html içindeki MWV ile aynı olmalı; her yayında ikisi birlikte artırılır. Kitaplıklar ayrı önbellekte durur:
   lib/ içindeki bir dosya değişirse L de artırılır. */
const V='22.1',C='mwar-'+V,L='mwar-lib-1';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-192.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-64.png'],THREE='lib/three.js',FONT=['lib/fonts/barlow-400-latin-ext.woff2','lib/fonts/barlow-400-latin.woff2','lib/fonts/barlow-500-latin-ext.woff2','lib/fonts/barlow-500-latin.woff2','lib/fonts/barlow-600-latin-ext.woff2','lib/fonts/barlow-600-latin.woff2','lib/fonts/barlow-condensed-500-latin-ext.woff2','lib/fonts/barlow-condensed-500-latin.woff2','lib/fonts/barlow-condensed-600-latin-ext.woff2','lib/fonts/barlow-condensed-600-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const l=await caches.open(L);if(!await l.match(THREE))await l.add(THREE);for(const f of FONT)if(!await l.match(f))await l.add(f);const c=await caches.open(C);await c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mwar-')&&k!==C&&k!==L).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='gec')self.skipWaiting();else if(e.data==='surum'&&e.ports[0])e.ports[0].postMessage(V)});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com',lib=u.origin===location.origin&&u.pathname.includes('/lib/');
 if(u.origin!==location.origin&&!font)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(res.ok&&/\/(index\.html)?$/.test(u.pathname)){const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(lib?L:C).then(c=>c.put(r,cp))}return res})))});
