import { connectDB } from '@/lib/db';
import Subscription from '@/models/Subscription';
import { NextResponse } from 'next/server';
import webpush from 'web-push';

// Configure VAPID keys
webpush.setVapidDetails(
  'mailto:hariskhan0207@gmail.com',
  process.env.VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

// Shared notification payload
const payload = JSON.stringify({
  title: 'Daily Update',
  body: 'Check out our latest products!',
  icon: '/icon.png'
});

// Function to send push notifications
async function sendNotifications() {
  await connectDB();
  const subs = await Subscription.find({});
  let sentCount = 0;
  let failCount = 0;

  for (const sub of subs) {
    try {
      // If you store subscription in "subscription" field, adjust here:
      const subscription = sub.subscription || sub; 
      await webpush.sendNotification(subscription, payload);
      sentCount++;
    } catch (err) {
      console.error('Push failed for', sub.endpoint, err);
      failCount++;
    }
  }

  return { sentCount, failCount, total: subs.length };
}

// Handle GET requests (testing in browser)
export async function GET() {
  const { sentCount, failCount, total } = await sendNotifications();
  return NextResponse.json({
    status: 'completed',
    total,
    sentCount,
    failCount
  });
}

// Handle POST requests (from frontend or cron jobs)
export async function POST() {
  const { sentCount, failCount, total } = await sendNotifications();
  return NextResponse.json({
    status: 'completed',
    total,
    sentCount,
    failCount
  });
}
