import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Application from '@/lib/models/Application';
import Project from '@/lib/models/Project';
import Notification from '@/lib/models/Notification';

export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    await connectDB();

    const applications = await Application.find({ applicant: session.user.id })
      .populate('project', 'title status rolesNeeded')
      .populate('applicant', 'name avatar')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ applications });
  } catch (err) {
    console.error('Get applications error:', err);
    return NextResponse.json({ message: 'Failed to fetch applications.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    const body = await request.json();
    const { projectId, role, message } = body;

    if (!projectId || !role || !message) {
      return NextResponse.json(
        { message: 'Project, role, and message are required.' },
        { status: 400 }
      );
    }

    if (message.length < 20 || message.length > 500) {
      return NextResponse.json(
        { message: 'Message must be between 20 and 500 characters.' },
        { status: 400 }
      );
    }

    await connectDB();

    const project = await Project.findById(projectId);

    if (!project) {
      return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
    }

    if (project.owner.toString() === session.user.id) {
      return NextResponse.json(
        { message: 'You cannot apply to your own project.' },
        { status: 400 }
      );
    }

    if (project.status === 'completed') {
      return NextResponse.json(
        { message: 'This project is no longer accepting applicants.' },
        { status: 400 }
      );
    }

    const isMember = project.members.some(
      (memberId) => memberId.toString() === session.user.id
    );

    if (isMember) {
      return NextResponse.json(
        { message: 'You are already a member of this project.' },
        { status: 400 }
      );
    }

    const application = await Application.create({
      project: projectId,
      applicant: session.user.id,
      role,
      message,
      status: 'pending',
    });

    await Notification.create({
      recipient: project.owner,
      type: 'applied',
      message: `${session.user.name} applied to join "${project.title}" as ${role}.`,
      link: `/dashboard/incoming`,
    });

    await application.populate('project', 'title status rolesNeeded');
    await application.populate('applicant', 'name avatar');

    return NextResponse.json({ application }, { status: 201 });
  } catch (err) {
    if (err?.code === 11000) {
      return NextResponse.json(
        { message: 'You have already applied to this project.' },
        { status: 409 }
      );
    }
    console.error('Create application error:', err);
    return NextResponse.json({ message: 'Failed to submit application.' }, { status: 500 });
  }
}
