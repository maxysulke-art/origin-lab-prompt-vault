var C='olpv-v4';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','index.html','manifest.json'])}).catch(function(){}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(function(x){var c=x.clone();caches.open(C).then(function(h){h.put(r,c)});return x}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('index.html')||caches.match('./')})}));return}
 e.respondWith(caches.match(r).then(function(m){var f=fetch(r).then(function(x){if(x&&x.ok){var c=x.clone();caches.open(C).then(function(h){h.put(r,c)})}return x}).catch(function(){return m});return m||f}))});
