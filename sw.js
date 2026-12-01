// Retire the worker used by existing Chinese installations.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith('dalia-app-')) await caches.delete(key);
  }
  await self.clients.claim();
  await self.registration.unregister();
})()));
