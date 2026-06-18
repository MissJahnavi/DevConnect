import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Notification from '@/lib/models/Notification';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    await connectDB();

    const [notifications, unreadCount] = await Promise.all([
      Notification.find({ recipient: session.user.id })
        .sort({ createdAt: -1 })
        .limit(20)
        .lean(),
      Notification.countDocuments({ recipient: session.user.id, read: false }),
    ]);

    return NextResponse.json({ notifications, unreadCount });
  } catch (err) {
    console.error('Get notifications error:', err);
    return NextResponse.json({ message: 'Failed to fetch notifications.' }, { status: 500 });
  }
}
