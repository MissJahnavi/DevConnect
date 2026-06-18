import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Application from '@/lib/models/Application';
import { isValidId } from '@/lib/utils';

export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ applied: false });
    }

    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    if (!projectId || !isValidId(projectId)) {
      return NextResponse.json({ message: 'Invalid project id.' }, { status: 400 });
    }

    await connectDB();

    const application = await Application.findOne({
      project: projectId,
      applicant: session.user.id,
    }).lean();

    if (!application) {
      return NextResponse.json({ applied: false });
    }

    return NextResponse.json({ applied: true, application });
  } catch (err) {
    console.error('Check application error:', err);
    return NextResponse.json({ message: 'Failed to check application status.' }, { status: 500 });
  }
}
