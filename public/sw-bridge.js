// Minimal offline bridge — PWA install + queue persistence helper
// Actual caching is handled by vite-plugin-pwa; this exposes queue helpers for the UI
self.addEventListener('install', (e) => { self.skipWaiting() })
self.addEventListener('activate', (e) => { self.clients.claim() })
