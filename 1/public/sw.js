// Service Worker — Thư điện tử Nhà Hán Ngữ (PWA & Web Push)
const SW_VERSION = 'nhn-mail-v2.2.0';

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// Luôn ưu tiên mạng cho API và HTML để hộp thư luôn tươi mới
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.startsWith('/api/')) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

// Nhận Web Push ngay cả khi đóng trình duyệt
self.addEventListener('push', event => {
  let payload = { title: 'Thư điện tử Nhà Hán Ngữ', body: 'Bạn có thư mới trong hộp thư đến.', url: '/mail' };
  try {
    if (event.data) {
      const data = event.data.json();
      payload = { ...payload, ...data };
    }
  } catch {
    if (event.data) payload.body = event.data.text();
  }
  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/app-icon-192.png',
      badge: '/app-icon-192.png',
      tag: payload.tag || 'nhn-mail-push',
      data: { url: payload.url || '/mail' },
      renotify: true,
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/mail';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
