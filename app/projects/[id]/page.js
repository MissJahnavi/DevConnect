import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import TechBadge from '@/components/ui/TechBadge';
import SaveButton from '@/components/project/SaveButton';
import ApplyModal from '@/components/application/ApplyModal';
import DeleteProjectButton from '@/components/project/DeleteProjectButton';

async function getProject(id) {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

  try {
    const res = await fetch(`${baseUrl}/api/projects/${id}`, { cache: 'no-store' });

    if (!res.ok) return null;

    const data = await res.json();
    return data.project;
  } catch (err) {
    console.error('Failed to fetch project', err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const project = await getProject(params.id);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.description?.slice(0, 160),
  };
}

export default async function ProjectDetailPage({ params }) {
  const project = await getProject(params.id);

  if (!project) {
    notFound();
  }

  const session = await getServerSession(authOptions);
  const isOwner = session?.user?.id === project.owner?._id?.toString();
  const owner = project.owner || {};
  const members = project.members || [];

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        <TechBadge label={project.status} type="status" />
        <TechBadge label={project.difficulty} type="difficulty" />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">{project.title}</h1>

        <div className="flex items-center gap-2">
          <SaveButton projectId={project._id} />
          {!isOwner && project.status === 'open' && <ApplyModal project={project} />}
          {isOwner && (
            <>
              <Link
                href={`/projects/${project._id}/edit`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Edit
              </Link>
              <DeleteProjectButton projectId={project._id} />
            </>
          )}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-4 mt-6 flex items-center gap-3">
        {owner.avatar ? (
          <Image
            src={owner.avatar}
            alt={owner.name || 'Owner'}
            width={40}
            height={40}
            className="rounded-full"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white">
            {owner.name?.[0]?.toUpperCase() || '?'}
          </div>
        )}
        <div>
          <Link
            href={`/profile/${owner._id}`}
            className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
          >
            {owner.name}
          </Link>
          <p className="text-xs text-gray-500 mt-0.5">
            {owner.bio ? owner.bio.slice(0, 80) : 'Project owner'}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">About this project</h2>
        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap mt-2">
          {project.description}
        </p>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Tech stack</h2>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {(project.techStack || []).map((tech) => (
            <TechBadge key={tech} label={tech} type="tech" />
          ))}
        </div>
      </div>

      {project.rolesNeeded && project.rolesNeeded.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900">Roles needed</h2>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.rolesNeeded.map((role) => (
              <TechBadge key={role} label={role} type="role" />
            ))}
          </div>
        </div>
      )}

      {(project.githubUrl || project.liveUrl) && (
        <div className="mt-8 flex flex-wrap gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              View on GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              View Live
            </a>
          )}
        </div>
      )}

      {members.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900">Team ({members.length})</h2>
          <div className="flex flex-wrap gap-2 mt-3">
            {members.map((member) => (
              <Link
                key={member._id}
                href={`/profile/${member._id}`}
                className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 hover:border-gray-300 transition-all"
              >
                {member.avatar ? (
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    width={20}
                    height={20}
                    className="rounded-full"
                  />
                ) : (
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-[10px] font-semibold text-white">
                    {member.name?.[0]?.toUpperCase() || '?'}
                  </div>
                )}
                <span className="text-sm text-gray-700">{member.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
