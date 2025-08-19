'use client';

import { useState } from 'react';
// If your push.ts file is in the 'lib' folder at the project root, use:
import { registerServiceWorker, subscribeToPush } from '../lib/push';
// Or, if you want to use the '@' alias, make sure your tsconfig.json and next.config.js are configured for path aliases.

export default function PushButton() {
  const [subscribed, setSubscribed] = useState(false);

  const PUBLIC_VAPID_KEY = 'BDuxvevPMOFg0EWkTa68yD7IP0e-bfwdrzSAwWqjD6uBunnKKWffLxysgeMNjAhyaptnCYYRJ99T_kuOXHAOrLw'; // Replace this

  const handleSubscribe = async () => {
    try {
      const registration = await registerServiceWorker();

      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        alert('Permission denied for notifications.');
        return;
      }

      const subscription = await subscribeToPush(registration, PUBLIC_VAPID_KEY);

      await fetch('/api/subscribe', {
        method: 'POST',
        body: JSON.stringify(subscription),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      setSubscribed(true);
    } catch (err) {
      console.error('Subscription error:', err);
    }
  };

  return (
    <button
      onClick={handleSubscribe}
      disabled={subscribed}
      className="px-4 py-2 bg-blue-600 text-white rounded"
    >
      {subscribed ? 'Subscribed' : 'Enable Push Notifications'}
    </button>
  );
}

// ✅ Step 4: Add to Your Page
// You can now use this in any page:

// jsx
// Copy
// Edit
// import PushButton from '@/components/PushButton';

// export default function Home() {
//   return (
//     <main className="p-6">
//       <h1 className="text-2xl mb-4">Push Notifications Demo</h1>
//       <PushButton />
//     </main>
//   );
// }