const CACHE='agen-v32';
const SHELL=[
  './',
  './index.html',
  './style.css?v=32',
  './app.js?v=32',
  './fonts/BodoniModa_400Regular.woff2',
  './fonts/BodoniModa_400Regular_Italic.woff2',
  './fonts/BodoniModa_700Bold.woff2',
  './fonts/BodoniModa_700Bold_Italic.woff2',
  './assets/genesis-poster.jpg'
];
const MAX_RUNTIME_ENTRIES=80;

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>
    Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.mode==='navigate'){
    e.respondWith(
      fetch(e.request).catch(()=>caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(r=>{
      if(r)return r;
      return fetch(e.request).then(resp=>{
        if(resp.ok&&url.origin===location.origin){
          const clone=resp.clone();
          caches.open(CACHE).then(c=>{c.put(e.request,clone);c.keys().then(k=>{if(k.length>MAX_RUNTIME_ENTRIES+SHELL.length)c.delete(k[0])})});
        }
        return resp;
      });
    })
  );
});
