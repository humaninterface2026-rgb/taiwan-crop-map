// 農知島已搬到 https://humaninterface2026.com/nongzhidao/ ：清掉舊的離線快取，讓訪客看得到轉址頁
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('taiwan-crop-')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
})()));
