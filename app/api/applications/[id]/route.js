import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Application from '@/lib/models/Application';
import Project from '@/lib/models/Project';
import Notification from '@/lib/models/Notification';
import { isValidId } from '@/lib/utils';

export async function PUT(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ message: 'You must be signed in.' }, { status: 401 });
    }

    const { id } = params;

    if (!isValidId(id)) {
      return NextResponse.json({ message: 'Invalid application id.' }, { status: 400 });
    }

    const { status } = await request.json();

    if (!['accepted', 'rejected'].includes(status)) {
      return NextResponse.json(
        { message: 'Status must be either "accepted" or "rejected".' },
        { status: 400 }
      );
    }

    await connectDB();

    const application = await Application.findById(id).populate('project');

    if (!application) {
      return NextResponse.json({ message: 'Application not found.' }, { status: 404 });
    }

    const project = application.project;

    if (project.owner.toString() !== session.user.id) {
      return NextResponse.json(
        { message: 'You are not authorized to review this application.' },
        { status: 403 }
      );
    }

    if (application.status !== 'pending') {
      return NextResponse.json(
        { message: 'This application has already been reviewed.' },
        { status: 400 }
      );
    }

    application.status = status;
    await application.save();

    if (status === 'accepted') {
      await Project.findByIdAndUpdate(project._id, {
        $addToSet: { members: application.applicant },
      });
    }

    await Notification.create({
      recipient: application.applicant,
      type: status === 'accepted' ? 'accepted' : 'rejected',
      message:
        status === 'accepted'
          ? `Your application to join "${project.title}" was accepted!`
          : `Your application to join "${project.title}" was not accepted this time.`,
      link: `/projects/${project._id}`,
    });

    return NextResponse.json({ application });
  } catch (err) {
    console.error('Update application error:', err);
    return NextResponse.json({ message: 'Failed to update application.' }, { status: 500 });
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
      return NextResponse.json({ message: 'Invalid application id.' }, { status: 400 });
    }

    await connectDB();

    const application = await Application.findById(id);

    if (!application) {
      return NextResponse.json({ message: 'Application not found.' }, { status: 404 });
    }

    if (application.applicant.toString() !== session.user.id) {
      return NextResponse.json(
        { message: 'You are not authorized to withdraw this application.' },
        { status: 403 }
      );
    }

    if (application.status !== 'pending') {
      return NextResponse.json(
        { message: 'Only pending applications can be withdrawn.' },
        { status: 400 }
      );
    }

    await Application.findByIdAndDelete(id);

    return NextResponse.json({ message: 'Application withdrawn successfully.' });
  } catch (err) {
    console.error('Delete application error:', err);
    return NextResponse.json({ message: 'Failed to withdraw application.' }, { status: 500 });
  }
}
