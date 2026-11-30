// Augmente le numéro de version à chaque mise à jour
const CACHE="academie-mnl-v1";
const FICHIERS=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("academie-mnl-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Réseau d'abord, cache si hors connexion
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||!e.request.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copie=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copie))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
