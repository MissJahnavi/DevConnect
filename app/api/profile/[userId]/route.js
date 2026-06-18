import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import Project from '@/lib/models/Project';
import { isValidId } from '@/lib/utils';

export async function GET(request, { params }) {
  try {
    const { userId } = params;

    if (!isValidId(userId)) {
      return NextResponse.json({ message: 'Invalid user id.' }, { status: 400 });
    }

    await connectDB();

    const user = await User.findById(userId).select('-password -savedProjects').lean();

    if (!user) {
      return NextResponse.json({ message: 'User not found.' }, { status: 404 });
    }

    const [ownedProjects, memberProjects] = await Promise.all([
      Project.find({ owner: userId })
        .populate('owner', 'name avatar')
        .sort({ createdAt: -1 })
        .lean(),
      Project.find({ members: userId, owner: { $ne: userId } })
        .populate('owner', 'name avatar')
        .sort({ createdAt: -1 })
        .lean(),
    ]);

    const stats = {
      ownedCount: ownedProjects.length,
      memberCount: memberProjects.length,
      skillCount: (user.skills || []).length,
    };

    return NextResponse.json({ user, ownedProjects, memberProjects, stats });
  } catch (err) {
    console.error('Get public profile error:', err);
    return NextResponse.json({ message: 'Failed to fetch profile.' }, { status: 500 });
  }
}
