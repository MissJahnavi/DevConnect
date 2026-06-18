import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import Application from '@/lib/models/Application';
import Notification from '@/lib/models/Notification';
import TechBadge from '@/components/ui/TechBadge';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  await connectDB();

  const [recentProjects, recentApplications, pendingIncomingCount, unreadNotificationsCount] =
    await Promise.all([
      Project.find({ owner: session.user.id }).sort({ createdAt: -1 }).limit(5).lean(),
      Application.find({ applicant: session.user.id })
        .populate('project', 'title status')
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
      (async () => {
        const ownedProjects = await Project.find(
          { owner: session.user.id },
          { _id: 1 }
        ).lean();
        const ownedIds = ownedProjects.map((p) => p._id);
        return Application.countDocuments({ project: { $in: ownedIds }, status: 'pending' });
      })(),
      Notification.countDocuments({ recipient: session.user.id, read: false }),
    ]);

  const hasNoAvatar = !session.user.avatar;
  const hasNoProjects = recentProjects.length === 0;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
          Welcome back, {session.user.name}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Here&apos;s what&apos;s happening with your projects.
        </p>
      </div>

      {hasNoAvatar && hasNoProjects && (
        <div className="flex items-center justify-between gap-4 bg-gray-50 border border-gray-100 rounded-lg p-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-gray-900">Complete your profile</p>
            <p className="text-sm text-gray-500 mt-0.5">
              Add an avatar and post your first project to get started.
            </p>
          </div>
          <Link
            href="/profile/edit"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors whitespace-nowrap"
          >
            Edit Profile
          </Link>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Link
          href="/dashboard/projects"
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all"
        >
          <p className="text-3xl font-semibold text-gray-900">{recentProjects.length}</p>
          <p className="text-xs text-gray-500 mt-0.5">My Projects</p>
        </Link>
        <Link
          href="/dashboard/applications"
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all"
        >
          <p className="text-3xl font-semibold text-gray-900">{recentApplications.length}</p>
          <p className="text-xs text-gray-500 mt-0.5">My Applications</p>
        </Link>
        <Link
          href="/dashboard/incoming"
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all"
        >
          <p className="text-3xl font-semibold text-gray-900">{pendingIncomingCount}</p>
          <p className="text-xs text-gray-500 mt-0.5">Pending Incoming</p>
        </Link>
        <Link
          href="/dashboard/notifications"
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all"
        >
          <p className="text-3xl font-semibold text-gray-900">{unreadNotificationsCount}</p>
          <p className="text-xs text-gray-500 mt-0.5">Unread Notifications</p>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
        <div>
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Recent Projects</h2>
            <Link href="/dashboard/projects" className="text-sm text-indigo-600 hover:text-indigo-700">
              View all →
            </Link>
          </div>
          {recentProjects.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <p className="text-sm text-gray-500">You haven&apos;t posted any projects yet.</p>
              <Link
                href="/projects/create"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors mt-3"
              >
                Post a Project
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {recentProjects.map((project) => (
                <Link
                  key={project._id}
                  href={`/projects/${project._id}`}
                  className="flex items-center justify-between bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-all"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{project.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <TechBadge label={project.status} type="status" />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
            <Link
              href="/dashboard/applications"
              className="text-sm text-indigo-600 hover:text-indigo-700"
            >
              View all →
            </Link>
          </div>
          {recentApplications.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <p className="text-sm text-gray-500">You haven&apos;t applied to any projects yet.</p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors mt-3"
              >
                Browse Projects
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {recentApplications.map((application) => (
                <Link
                  key={application._id}
                  href={`/projects/${application.project?._id}`}
                  className="flex items-center justify-between bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-all"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{application.project?.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Applied as {application.role}</p>
                  </div>
                  <TechBadge label={application.status} type="status" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
