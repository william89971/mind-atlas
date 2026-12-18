const prefix = 'mind-atlas-field-';
const cacheName = prefix + '0.15.0-r1';
const local = path => new URL(path,self.registration.scope).href;
const entries=new Map(['','study/'].flatMap(path=>{
  const file=local(path+'index.html');
  return [local(path),file].map(url=>[new URL(url).pathname,file]);
}));
self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const response=await fetch(local('assets.json'),{cache:'reload'});
    if(!response.ok) throw new Error('Missing asset manifest');
    const files=await response.json();
    const cache=await caches.open(cacheName);
    await cache.addAll([...files,'assets.json'].map(path=>new Request(local(path),{cache:'reload'})));
    // Use the browser's waiting state. An old document can still be fetching
    // scripts. Claiming it mid-load would combine two different versions.
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(self.registration.scope)) return;
  if (url.search === "?station-retry" && ["learning/research.js","learning/teaching.js"].some(path => url.pathname === new URL(local(path)).pathname)) {
    event.respondWith(caches.open(cacheName).then(cache=>cache.match(url.origin+url.pathname)).then(hit=>hit || fetch(event.request)));
    return;
  }
  if (event.request.mode === 'navigate') {
    const index=entries.get(url.pathname);
    if (!index) return;
    event.respondWith(caches.open(cacheName).then(cache => cache.match(index)).then(response => response || fetch(event.request)));
    return;
  }
  {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(event.request)).then(response => response || fetch(event.request)));
  }
});
