/* The old Officina 3D service worker is replaced by this one, which empties its cache and switches itself off:
   the app now lives at https://pilleddufrancesco-maker.github.io/homefline-studio/ */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('officina3d-')) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({type: 'window'})) c.navigate('https://pilleddufrancesco-maker.github.io/homefline-studio/');
  })());
});
