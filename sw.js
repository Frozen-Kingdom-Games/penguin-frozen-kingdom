/* Penguin: The Frozen Kingdom — service worker retired.
   The earlier offline shell served a cached copy of index.html to every visitor
   (cache-first, ignoreSearch), so a new build never reached anyone who had
   played before. This version deletes every cache for the site, unregisters
   itself, and stops intercepting requests. 2026-12-26T23:10 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (_) {}
    try { await self.registration.unregister(); } catch (_) {}
    try {
      const list = await self.clients.matchAll({ type: 'window' });
      for (const client of list) { try { client.navigate(client.url); } catch (_) {} }
    } catch (_) {}
  })());
});
