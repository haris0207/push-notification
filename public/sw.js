// public/sw.js

self.addEventListener('push', (event) => {
  const data = event.data.json();

  const options = {
    body: data.body,
    icon: '/icon.png', // Optional icon
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});
