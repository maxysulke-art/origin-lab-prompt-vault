/* Origin Lab offline cache — v15. Update app assets without deleting unrelated site caches. */
var C='origin-lab-v15';
var CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(C).then(function(cache){
  return Promise.all(CORE.map(function(url){return cache.add(url).catch(function(){return null})}));
 }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.filter(function(key){return /^(olpv-v\d+|origin-lab-v\d+)$/.test(key)&&key!==C}).map(function(key){return caches.delete(key)}));
 }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 var request=e.request;
 if(request.method!=='GET')return;
 var url;
 try{url=new URL(request.url)}catch(err){return}
 if(url.origin!==location.origin)return;
 if(request.mode==='navigate'){
  e.respondWith((async function(){
   try{
    var response=await fetch(request);
    if(response&&response.ok){try{var cache=await caches.open(C);await cache.put(request,response.clone())}catch(cacheErr){}}
    return response;
   }catch(networkErr){
    var cache=await caches.open(C);
    return await cache.match(request)||await cache.match('index.html')||await cache.match('./')||Response.error();
   }
  })());
  return;
 }
 e.respondWith((async function(){
  var cache=await caches.open(C),cached=await cache.match(request);
  var update=fetch(request).then(function(response){
   if(response&&response.ok){var copy=response.clone();return cache.put(request,copy).then(function(){return response})}
   return response;
  }).catch(function(){return null});
  if(cached){e.waitUntil(update.then(function(){}));return cached}
  return await update||Response.error();
 })());
});
