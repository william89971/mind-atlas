const prefix = 'mind-atlas-field-';
const cacheName = prefix + '0.5.0';
const local = path => new URL(path,self.registration.scope).href;
const index=local('index.html');
self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const response=await fetch(local('assets.json'),{cache:'reload'});
    if(!response.ok) throw new Error('Missing asset manifest');
    const files=await response.json();
    const cache=await caches.open(cacheName);
    await cache.addAll([...files,'assets.json'].map(path=>new Request(local(path),{cache:'reload'})));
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
  if (event.request.mode === 'navigate') {
    if (url.href !== self.registration.scope && url.pathname !== new URL(index).pathname) return;
    event.respondWith(caches.open(cacheName).then(cache => cache.match(index)).then(response => response || fetch(event.request)));
    return;
  }
  {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(event.request)).then(response => response || fetch(event.request)));
  }
});
