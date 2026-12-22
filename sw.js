var C="bilderraetsel-v2";
self.addEventListener("install",function(e){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(function(n){
    if(n&&n.status===200){var cp=n.clone();caches.open(C).then(function(c){c.put(e.request,cp);});}
    return n;
  }).catch(function(){return caches.match(e.request);}));
});
