
const CACHE = 'vault-mvp-014';

const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest'
];

// Installation : les fichiers essentiels sont mis en cache.
// Un fichier manquant ne bloque plus toute l'installation.
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);

    await Promise.all(
      APP_SHELL.map(async file => {
        try {
          const response = await fetch(file, { cache: 'no-cache' });

          if (response.ok) {
            await cache.put(file, response);
          } else {
            console.warn('VAULT : fichier non mis en cache :', file);
          }
        } catch (error) {
          console.warn('VAULT : cache impossible :', file, error);
        }
      })
    );

    await self.skipWaiting();
  })());
});

// Activation : suppression des anciens caches VAULT.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key => key.startsWith('vault-mvp-') && key !== CACHE)
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

// Réseau prioritaire, cache en secours.
self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: 'no-cache' });

        if (response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put('./index.html', response.clone());
        }

        return response;
      } catch {
        return (await caches.match('./index.html')) || Response.error();
      }
    })());

    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);

    try {
      const response = await fetch(request, { cache: 'no-cache' });

      if (response.ok) {
        await cache.put(request, response.clone());
      }

      return response;
    } catch {
      return (await cache.match(request)) || Response.error();
    }
  })());
});
