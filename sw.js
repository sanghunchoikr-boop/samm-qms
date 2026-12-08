/* SAMM QMS service worker — 신규 불량 푸시 알림 / Notificaciones push de nuevos defectos */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    const cl = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    cl.forEach(c => c.postMessage({ t: 'push' }));
    return self.registration.showNotification('🚨 신규 불량 등록 · Nuevo defecto', {
      body: '탭하여 확인하세요 · Toque para revisar',
      tag: 'samm-new', renotify: true, requireInteraction: true,
      vibrate: [400, 150, 400, 150, 400], icon: 'icon-192.png', badge: 'icon-192.png'
    });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const cl = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of cl) { if (c.url.startsWith(self.registration.scope)) { await c.focus(); c.postMessage({ t: 'push' }); return; } }
    return self.clients.openWindow('./#list');
  })());
});
