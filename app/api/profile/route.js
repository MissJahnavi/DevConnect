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

    const user = await User.findById(session.user.id).select('-password');

    if (!user) {
      return NextResponse.json({ message: 'User not found.' }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (err) {
    console.error('Get profile error:', err);
    return NextResponse.json({ message: 'Failed to fetch profile.' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    const body = await request.json();

    const allowedFields = ['name', 'bio', 'skills', 'githubUrl', 'portfolioUrl', 'avatar'];
    const allowedUpdates = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        allowedUpdates[field] = body[field];
      }
    }

    if (!allowedUpdates.name || !allowedUpdates.name.trim()) {
      return NextResponse.json({ message: 'Name is required.' }, { status: 400 });
    }

    if (allowedUpdates.name.length > 60) {
      return NextResponse.json(
        { message: 'Name must be 60 characters or fewer.' },
        { status: 400 }
      );
    }

    if (allowedUpdates.bio && allowedUpdates.bio.length > 300) {
      return NextResponse.json(
        { message: 'Bio must be 300 characters or fewer.' },
        { status: 400 }
      );
    }

    await connectDB();

    const updated = await User.findByIdAndUpdate(session.user.id, allowedUpdates, {
      new: true,
      runValidators: true,
    }).select('-password');

    return NextResponse.json({ user: updated });
  } catch (err) {
    console.error('Update profile error:', err);
    return NextResponse.json({ message: 'Failed to update profile.' }, { status: 500 });
  }
}
