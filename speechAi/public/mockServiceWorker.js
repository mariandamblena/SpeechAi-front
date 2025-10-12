// Minimal stub service worker to avoid MSW registration MIME errors in dev.
// This is a no-op worker: it prevents registration errors but does not perform any mocking.
// For full MSW support, run: npx msw init public/ --save

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('fetch', () => {
  // Intentionally empty. MSW-generated worker has runtime mocking logic.
})
