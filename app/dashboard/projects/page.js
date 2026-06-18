import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import TechBadge from '@/components/ui/TechBadge';
import DeleteProjectButton from '@/components/project/DeleteProjectButton';

export default async function DashboardProjectsPage() {
  const session = await getServerSession(authOptions);

  await connectDB();

  const projects = await Project.find({ owner: session.user.id })
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">My Projects</h1>
        <Link
          href="/projects/create"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors"
        >
          Post a Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-3xl mb-3">○</p>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">No projects yet</h3>
          <p className="text-sm text-gray-400 mb-5">
            Post your first project to start finding collaborators.
          </p>
          <Link
            href="/projects/create"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Post a Project
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {projects.map((project) => (
            <div
              key={project._id}
              className="flex flex-wrap items-center justify-between gap-4 bg-white border border-gray-200 rounded-xl p-5"
            >
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <TechBadge label={project.status} type="status" />
                  <TechBadge label={project.difficulty} type="difficulty" />
                </div>
                <Link
                  href={`/projects/${project._id}`}
                  className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
                >
                  {project.title}
                </Link>
                <p className="text-xs text-gray-400 mt-1">
                  {(project.members || []).length} members ·{' '}
                  {new Date(project.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2">
                <Link
                  href={`/projects/${project._id}/edit`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Edit
                </Link>
                <DeleteProjectButton projectId={project._id.toString()} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
