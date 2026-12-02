/* Origin Lab offline cache — versioned so app updates replace stale assets. */
var C='origin-lab-v10';
var CORE=['./','index.html','manifest.json'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(C).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var copy=res.clone();caches.open(C).then(function(c){c.put(r,copy)});}return res;}).catch(function(){return caches.match(r).then(function(hit){return hit||caches.match('index.html')||caches.match('./')||Response.error();});}));
  return;
 }
 e.respondWith(caches.match(r).then(function(hit){var fresh=fetch(r).then(function(res){if(res&&res.ok){var copy=res.clone();caches.open(C).then(function(c){c.put(r,copy)});}return res;}).catch(function(){return hit;});return hit||fresh;}));
});
