// Sparar spelet på telefonen så att det går att spela utan nät.
const CACHE='klumpa-1';
const FONT='https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap';
const FILER=['./','manifest.json','apple-touch-icon.png?v=1','icon-192.png','icon-512.png',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);await c.addAll(FILER);
  try{const svar=await fetch(FONT);await c.put(FONT,svar.clone());
    await c.addAll([...(await svar.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))}catch(e){}
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const spara=svar=>{if(svar.ok||svar.type==='opaque'){const kopia=svar.clone();caches.open(CACHE).then(c=>c.put(r,kopia))}return svar};
  // sidan hämtas från nätet först, så att uppdateringar kommer fram
  if(r.mode==='navigate')e.respondWith(fetch(r).then(spara).catch(()=>caches.match(r).then(t=>t||caches.match('./'))));
  else e.respondWith(caches.match(r).then(t=>t||fetch(r).then(spara)));
});
