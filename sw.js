const C='denklem-calar-v10';
const F=['./','index.html','nota-motoru-6.js','lame.js','ger.js','sinus.js','video.js','mp4.js','mp3.js','manifest.webmanifest','fonts/fonts.css','icons/icon-192.png','icons/icon-512.png',
'fonts/stix-two-text-greek-400-normal.woff2',
'fonts/stix-two-text-latin-ext-400-normal.woff2',
'fonts/stix-two-text-latin-400-normal.woff2',
'fonts/stix-two-text-extra-400-normal.woff2',
'fonts/stix-two-text-greek-400-italic.woff2',
'fonts/stix-two-text-latin-ext-400-italic.woff2',
'fonts/stix-two-text-latin-400-italic.woff2',
'fonts/stix-two-text-extra-400-italic.woff2',
'fonts/stix-two-text-greek-600-italic.woff2',
'fonts/stix-two-text-latin-ext-600-italic.woff2',
'fonts/stix-two-text-latin-600-italic.woff2',
'fonts/stix-two-text-extra-600-italic.woff2',
'fonts/albert-sans-latin-ext-500-normal.woff2',
'fonts/albert-sans-latin-500-normal.woff2',
'fonts/albert-sans-extra-500-normal.woff2',
'fonts/albert-sans-latin-ext-600-normal.woff2',
'fonts/albert-sans-latin-600-normal.woff2',
'fonts/albert-sans-extra-600-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// 10 MB'lık şarkıcı modeli ayrı bellekte durur, sürüm değişince yeniden inmez
self.addEventListener('activate',e=>e.waitUntil((async()=>{const M=await caches.open('denklem-model'),m=await caches.match('vokal.bin');if(m&&!await M.match('vokal.bin'))await M.put('vokal.bin',m);
  for(const k of await caches.keys())if(![C,'paylasim','denklem-model'].includes(k))await caches.delete(k);await self.clients.claim()})()));
const net=async r=>{const n=await fetch(r);if(n.ok&&n.status===200){const c=await caches.open(/\.bin$/.test(r.url||'')?'denklem-model':C);await c.put(r,n.clone()).catch(()=>{})}return n};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method==='POST'&&u.pathname.endsWith('/paylas')){e.respondWith((async()=>{try{const f=(await r.formData()).get('sarki');if(f)await(await caches.open('paylasim')).put('dosya',new Response(f,{headers:{'x-ad':encodeURIComponent(f.name||'')}}))}catch{}return Response.redirect('./?paylas=1',303)})());return}
  if(r.method!=='GET'||u.origin!==location.origin)return;
  // sayfa: önce ağ (güncelleme hemen gelsin), yoksa önbellek. Diğerleri: önce önbellek.
  if(r.mode==='navigate'){const a=net(new Request('index.html',{cache:'no-cache'})),k=()=>caches.match('index.html');e.waitUntil(a.catch(()=>{}));e.respondWith(Promise.race([a.then(n=>n.ok?n:k().then(m=>m||n)),new Promise(r=>setTimeout(r,3000)).then(k).then(m=>m||a)]).catch(k))}
  else e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||net(r)));
});
