const CACHE_NAME = 'poshai-v1.0.0';
const STATIC_CACHE_NAME = 'poshai-static-v1.0.0';
const DYNAMIC_CACHE_NAME = 'poshai-dynamic-v1.0.0';

// Files to cache immediately
const STATIC_ASSETS = [
  '/',
  '/dashboard',
  '/gallery',
  '/docs',
  '/faq',
  '/contact',
  '/manifest.json',
  '/icon.svg',
  // Add your critical CSS and JS files here
];

// API endpoints to cache
const API_ENDPOINTS = [
  '/api/auth/session',
  '/api/user/profile',
];

// Cache strategies
const cacheStrategies = {
  // Cache first with network fallback for static assets
  static: async (request) => {
    const cache = await caches.open(STATIC_CACHE_NAME);
    const cached = await cache.match(request);

    if (cached) {
      // Update cache in background
      fetch(request).then(response => {
        if (response.ok) {
          cache.put(request, response.clone());
        }
      });
      return cached;
    }

    try {
      const network = await fetch(request);
      if (network.ok) {
        cache.put(request, network.clone());
      }
      return network;
    } catch (error) {
      console.error('Network request failed:', error);
      throw error;
    }
  },

  // Network first with cache fallback for API calls
  api: async (request) => {
    try {
      const network = await fetch(request);
      if (network.ok) {
        const cache = await caches.open(DYNAMIC_CACHE_NAME);
        cache.put(request, network.clone());
      }
      return network;
    } catch (error) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) {
        return cached;
      }
      throw error;
    }
  },

  // Cache first for images
  image: async (request) => {
    const cache = await caches.open(DYNAMIC_CACHE_NAME);
    const cached = await cache.match(request);

    if (cached) {
      return cached;
    }

    try {
      const network = await fetch(request);
      if (network.ok) {
        cache.put(request, network.clone());
      }
      return network;
    } catch (error) {
      // Return a placeholder image for failed requests
      return new Response(
        JSON.stringify({ error: 'Image not available offline' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }
  },
};

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker installing...');

  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then(cache => {
        console.log('Caching static assets...');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker activating...');

  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== STATIC_CACHE_NAME && cacheName !== DYNAMIC_CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
    .then(() => self.clients.claim())
  );
});

// Fetch event - handle requests
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Skip non-GET requests and external requests
  if (request.method !== 'GET' || url.origin !== location.origin) {
    return;
  }

  // Determine strategy based on request type
  if (STATIC_ASSETS.includes(url.pathname) || url.pathname.includes('/_next/static')) {
    event.respondWith(cacheStrategies.static(request));
  } else if (url.pathname.startsWith('/api/')) {
    event.respondWith(cacheStrategies.api(request));
  } else if (url.pathname.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) {
    event.respondWith(cacheStrategies.image(request));
  } else if (url.pathname.includes('/docs') || url.pathname.includes('/faq')) {
    // Cache documentation pages
    event.respondWith(cacheStrategies.static(request));
  }
});

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

async function doBackgroundSync() {
  // Handle queued requests made while offline
  const cache = await caches.open(DYNAMIC_CACHE_NAME);
  const requests = await cache.keys();

  for (const request of requests) {
    if (request.url.includes('queued-request')) {
      try {
        const response = await cache.match(request);
        const data = await response?.json();

        // Retry the original request
        const originalRequest = new Request(data.originalUrl, {
          method: data.method,
          headers: data.headers,
          body: data.body,
        });

        const networkResponse = await fetch(originalRequest);

        if (networkResponse.ok) {
          // Remove queued request from cache
          await cache.delete(request);
          console.log('Background sync successful for:', data.originalUrl);
        }
      } catch (error) {
        console.error('Background sync failed:', error);
      }
    }
  }
}

// Push notification handling
self.addEventListener('push', (event) => {
  const options = {
    body: event.data?.text() || 'New notification from PoshAI',
    icon: '/icon.svg',
    badge: '/icon.svg',
    tag: 'poshai-notification',
    renotify: true,
    actions: [
      {
        action: 'view',
        title: 'View',
      },
      {
        action: 'dismiss',
        title: 'Dismiss',
      },
    ],
  };

  event.waitUntil(
    self.registration.showNotification('PoshAI', options)
  );
});

// Notification click handling
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Periodic background sync for cache updates
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'cache-update') {
    event.waitUntil(updateCaches());
  }
});

async function updateCaches() {
  try {
    const cache = await caches.open(STATIC_CACHE_NAME);

    // Update critical files
    for (const asset of STATIC_ASSETS) {
      try {
        const response = await fetch(asset);
        if (response.ok) {
          await cache.put(asset, response);
        }
      } catch (error) {
        console.error('Failed to update cache for:', asset, error);
      }
    }

    console.log('Cache update completed');
  } catch (error) {
    console.error('Cache update failed:', error);
  }
}

// Message handling from main thread
self.addEventListener('message', (event) => {
  const { type, payload } = event.data;

  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;
    case 'CACHE_UPDATE':
      updateCaches();
      break;
    case 'CLEAR_CACHE':
      clearCache();
      break;
    default:
      console.log('Unknown message type:', type);
  }
});

async function clearCache() {
  try {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map(name => caches.delete(name)));
    console.log('All caches cleared');
  } catch (error) {
    console.error('Failed to clear caches:', error);
  }
}