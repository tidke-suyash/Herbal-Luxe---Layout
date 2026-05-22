const CACHE_NAME = 'herbal-luxe-v1';

self.addEventListener('install', event => {
    console.log('SW: Installed');
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    console.log('SW: Activated');
    event.waitUntil(clients.claim());
});

self.addEventListener('fetch', event => {
    event.respondWith(
        fetch(event.request).catch(() =>
            new Response('You are offline, but the app is working!')
        )
    );
});
