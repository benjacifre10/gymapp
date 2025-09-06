const CACHE_NAME = 'gymapp-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/src/main.js',
  '/src/presentation/App.js',
  '/src/presentation/Router.js',
  '/src/presentation/views/HomeView.js',
  '/src/presentation/views/ManageView.js',
  '/src/presentation/views/ClockView.js',
  '/src/presentation/components/Component.js',
  '/src/presentation/components/ExerciseModal.js',
  '/src/core/application/WorkoutService.js',
  '/src/core/domain/WorkoutPlan.js',
  '/src/core/domain/Exercise.js',
  '/src/core/domain/SuperSet.js',
  '/src/core/infrastructure/WorkoutRepository.js',
  '/src/core/infrastructure/MuscleRepository.js',
  '/src/shared/utils/StyleLoader.js',
  '/src/shared/services/TimerService.js',
  '/src/shared/constants/MuscleGroups.js',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
