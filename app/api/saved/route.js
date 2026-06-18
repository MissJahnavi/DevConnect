import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    await connectDB();

    const user = await User.findById(session.user.id)
      .select('savedProjects')
      .populate({
        path: 'savedProjects',
        populate: { path: 'owner', select: 'name avatar' },
      })
      .lean();

    if (!user) {
      return NextResponse.json({ message: 'User not found.' }, { status: 404 });
    }

    return NextResponse.json(user.savedProjects || []);
  } catch (err) {
    console.error('Get saved projects error:', err);
    return NextResponse.json({ message: 'Failed to fetch saved projects.' }, { status: 500 });
  }
}
