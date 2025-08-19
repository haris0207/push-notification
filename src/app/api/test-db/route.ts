import { connectDB } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ status: 'MongoDB Connected ✅' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: 'Error', error: error.message }, { status: 500 });
  }
}
