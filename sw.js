const CACHE_NAME = 'comic-metaverse-v2';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/styles.css',
  '/Slide1.html',
  '/Slide2.html',
  '/slide3.html',
  '/slide4.html',
  '/slide5.html',
  '/slide6.html',
  '/slide7.html',
  '/slide8.html',
  '/slide9.html',
  '/slide10.html',
  '/assets/astronaut_avatar.webp',
  '/assets/compass_quest_bg.webp',
  '/assets/guardian_robot.webp',
  '/assets/The Compass Quest.webp',
  '/assets/The Friendship Bridge.webp',
  '/assets/The Journey Roadmap.webp',
  '/assets/The Jungle Ruins.webp',
  '/assets/The Methodology Pyramid.webp',
  '/assets/The Real-World Planet.webp',
  '/assets/The Victory Dance.webp',
  '/assets/The Wake-Up Stage.webp',
  '/assets/The Warm-Up Labyrinth.webp',
  '/assets/Welcome to the Metaverse.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        // We use addAll but catch errors on individual files so the whole thing doesn't fail
        return Promise.allSettled(ASSETS_TO_CACHE.map(url => {
          return cache.add(url).catch(err => console.log('Failed to cache:', url, err));
        }));
      })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Use Cache First, Network Fallback strategy for maximum speed
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then(networkResponse => {
        // Cache new successful GET responses
        if (event.request.method === 'GET' && networkResponse.status === 200) {
           const responseClone = networkResponse.clone();
           caches.open(CACHE_NAME).then(cache => {
             cache.put(event.request, responseClone);
           });
        }
        return networkResponse;
      }).catch(() => {
        // Return a fallback or do nothing if network fails and not in cache
      });
    })
  );
});
