import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Notification from '@/lib/models/Notification';

export async function PUT() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    await connectDB();

    await Notification.updateMany(
      { recipient: session.user.id, read: false },
      { $set: { read: true } }
    );

    return NextResponse.json({ message: 'Notifications marked as read.' });
  } catch (err) {
    console.error('Mark notifications read error:', err);
    return NextResponse.json(
      { message: 'Failed to mark notifications as read.' },
      { status: 500 }
    );
  }
}
