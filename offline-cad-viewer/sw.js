// Partscope's web version lived here as "Offline CAD Viewer" until it moved to /partscope/.
// Browsers that installed or opened it there still have its service worker, which keeps serving the old copy.
// When they next check for an update they get this file instead: it removes the old offline copy,
// unregisters itself and sends any open window to the new address. Nothing registers this file.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('ocv-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const wins = await self.clients.matchAll({ type: 'window' });
    await Promise.all(wins.map((w) => w.navigate('/partscope/').catch(() => {})));
  })());
});
