import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Application from '@/lib/models/Application';
import Project from '@/lib/models/Project';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    await connectDB();

    const ownedProjects = await Project.find({ owner: session.user.id }, { _id: 1 }).lean();
    const ownedProjectIds = ownedProjects.map((p) => p._id);

    const applications = await Application.find({ project: { $in: ownedProjectIds } })
      .populate('applicant', 'name avatar bio skills githubUrl')
      .populate('project', 'title status rolesNeeded')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ applications });
  } catch (err) {
    console.error('Get incoming applications error:', err);
    return NextResponse.json(
      { message: 'Failed to fetch incoming applications.' },
      { status: 500 }
    );
  }
}
