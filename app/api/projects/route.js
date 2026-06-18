import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';

const PAGE_SIZE = 9;

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const status = searchParams.get('status');
    const tech = searchParams.get('tech');
    const role = searchParams.get('role');
    const page = parseInt(searchParams.get('page') || '1', 10);

    const filter = {};

    if (search) {
      filter.$text = { $search: search };
    }

    if (status) {
      filter.status = status;
    }

    if (tech) {
      filter.techStack = { $in: [tech] };
    }

    if (role) {
      filter.rolesNeeded = { $in: [role] };
    }

    const skip = (page - 1) * PAGE_SIZE;

    const [projects, total] = await Promise.all([
      Project.find(filter)
        .populate('owner', 'name avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(PAGE_SIZE)
        .lean(),
      Project.countDocuments(filter),
    ]);

    const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

    return NextResponse.json({
      projects,
      total,
      page,
      totalPages,
      hasMore: page < totalPages,
    });
  } catch (err) {
    console.error('Get projects error:', err);
    return NextResponse.json({ message: 'Failed to fetch projects.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, techStack } = body;

    if (!title || !description || !Array.isArray(techStack) || techStack.length < 1) {
      return NextResponse.json(
        { message: 'Title, description, and at least one technology are required.' },
        { status: 400 }
      );
    }

    await connectDB();

    const project = await Project.create({
      title,
      description,
      techStack,
      rolesNeeded: body.rolesNeeded || [],
      status: body.status || 'open',
      difficulty: body.difficulty || 'intermediate',
      githubUrl: body.githubUrl || '',
      liveUrl: body.liveUrl || '',
      owner: session.user.id,
      members: [],
    });

    await project.populate('owner', 'name avatar');

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    console.error('Create project error:', err);
    return NextResponse.json({ message: 'Failed to create project.' }, { status: 500 });
  }
}
