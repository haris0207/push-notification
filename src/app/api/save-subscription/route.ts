import { connectDB } from '@/lib/db';
import Subscription from '@/models/Subscription';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();

  const exists = await Subscription.findOne({ endpoint: data.endpoint });
  if (!exists) {
    await Subscription.create(data);
  }

  return NextResponse.json({ status: 'success' });
}
