// lib/subscribeClient.js

import { registerServiceWorker, subscribeToPush } from './push';

export async function handlePushSubscribe() {
  const PUBLIC_VAPID_KEY = 'BEGjqzYzx1qy50X436f3oGHcYYXzzRXj3cM9vFJwrqOIleB0Ed7-azPomjbvFe2wv5pLnzR5ElAWtQ5RI5VjZA4'; // Replace this

  try {
    const registration = await registerServiceWorker();

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      console.warn('Notification permission denied.');
      return;
    }

    const subscription = await subscribeToPush(registration, PUBLIC_VAPID_KEY);
    console.log(JSON.stringify(subscription));

    await fetch('/api/save-subscription', {
      method: 'POST',
      body: JSON.stringify(subscription),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('User subscribed to push notifications.');
  } catch (err) {
    console.error('Push subscription error:', err);
  }
}
