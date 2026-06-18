import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import { isValidId } from '@/lib/utils';

export async function GET(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ saved: false });
    }

    const { projectId } = params;

    if (!isValidId(projectId)) {
      return NextResponse.json({ message: 'Invalid project id.' }, { status: 400 });
    }

    await connectDB();

    const user = await User.findById(session.user.id).select('savedProjects').lean();

    if (!user) {
      return NextResponse.json({ saved: false });
    }

    const saved = (user.savedProjects || []).some((id) => id.toString() === projectId);

    return NextResponse.json({ saved });
  } catch (err) {
    console.error('Check saved error:', err);
    return NextResponse.json({ message: 'Failed to check saved status.' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    const { projectId } = params;

    if (!isValidId(projectId)) {
      return NextResponse.json({ message: 'Invalid project id.' }, { status: 400 });
    }

    await connectDB();

    const user = await User.findById(session.user.id).select('savedProjects');

    if (!user) {
      return NextResponse.json({ message: 'User not found.' }, { status: 404 });
    }

    const alreadySaved = user.savedProjects.some((id) => id.toString() === projectId);

    let updatedUser;

    if (alreadySaved) {
      updatedUser = await User.findByIdAndUpdate(
        session.user.id,
        { $pull: { savedProjects: projectId } },
        { new: true }
      ).select('savedProjects');
    } else {
      updatedUser = await User.findByIdAndUpdate(
        session.user.id,
        { $addToSet: { savedProjects: projectId } },
        { new: true }
      ).select('savedProjects');
    }

    return NextResponse.json({
      saved: !alreadySaved,
      savedCount: updatedUser.savedProjects.length,
      message: alreadySaved ? 'Project removed from saved.' : 'Project saved.',
    });
  } catch (err) {
    console.error('Toggle saved error:', err);
    return NextResponse.json({ message: 'Failed to update saved projects.' }, { status: 500 });
  }
}
