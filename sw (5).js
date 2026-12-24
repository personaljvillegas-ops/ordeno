var V='ordeno-v8',EXTERNO='vacas-modelo',A=['./','index.html','camara.html','movimiento.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(A)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('ordeno-')===0&&n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  /* El reconocedor viene de internet: se baja una vez y queda guardado. */
  if(new URL(e.request.url).origin!==location.origin){
    e.respondWith(caches.open(EXTERNO).then(function(c){return c.match(e.request).then(function(x){return x||fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r})})}));return;
  }
  e.respondWith(caches.open(V).then(function(c){return fetch(e.request,{cache:'no-cache'}).then(function(r){if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(function(){return c.match(e.request,{ignoreSearch:true}).then(function(x){return x||c.match('index.html')})})}));
});
