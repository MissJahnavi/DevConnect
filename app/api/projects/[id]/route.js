import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import Application from '@/lib/models/Application';
import User from '@/lib/models/User';
import { isValidId } from '@/lib/utils';

export async function GET(request, { params }) {
  try {
    const { id } = params;

    if (!isValidId(id)) {
      return NextResponse.json({ message: 'Invalid project id.' }, { status: 400 });
    }

    await connectDB();

    const project = await Project.findById(id)
      .populate('owner', 'name avatar githubUrl bio')
      .populate('members', 'name avatar')
      .lean();

    if (!project) {
      return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
    }

    return NextResponse.json({ project });
  } catch (err) {
    console.error('Get project error:', err);
    return NextResponse.json({ message: 'Failed to fetch project.' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    const { id } = params;

    if (!isValidId(id)) {
      return NextResponse.json({ message: 'Invalid project id.' }, { status: 400 });
    }

    await connectDB();

    const project = await Project.findById(id);

    if (!project) {
      return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
    }

    if (project.owner.toString() !== session.user.id) {
      return NextResponse.json(
        { message: 'You are not authorized to edit this project.' },
        { status: 403 }
      );
    }

    const body = await request.json();

    const allowedUpdates = {};
    const allowedFields = [
      'title',
      'description',
      'techStack',
      'rolesNeeded',
      'status',
      'difficulty',
      'githubUrl',
      'liveUrl',
    ];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        allowedUpdates[field] = body[field];
      }
    }

    const updated = await Project.findByIdAndUpdate(id, allowedUpdates, {
      new: true,
      runValidators: true,
    })
      .populate('owner', 'name avatar githubUrl bio')
      .populate('members', 'name avatar');

    return NextResponse.json({ project: updated });
  } catch (err) {
    console.error('Update project error:', err);
    return NextResponse.json({ message: 'Failed to update project.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    const { id } = params;

    if (!isValidId(id)) {
      return NextResponse.json({ message: 'Invalid project id.' }, { status: 400 });
    }

    await connectDB();

    const project = await Project.findById(id);

    if (!project) {
      return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
    }

    if (project.owner.toString() !== session.user.id) {
      return NextResponse.json(
        { message: 'You are not authorized to delete this project.' },
        { status: 403 }
      );
    }

    await Promise.all([
      Project.findByIdAndDelete(id),
      Application.deleteMany({ project: id }),
      User.updateMany({ savedProjects: id }, { $pull: { savedProjects: id } }),
    ]);

    return NextResponse.json({ message: 'Project deleted successfully.' });
  } catch (err) {
    console.error('Delete project error:', err);
    return NextResponse.json({ message: 'Failed to delete project.' }, { status: 500 });
  }
}
