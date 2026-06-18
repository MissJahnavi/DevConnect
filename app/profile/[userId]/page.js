import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import ProjectCard from '@/components/project/ProjectCard';

async function getProfile(userId) {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

  try {
    const res = await fetch(`${baseUrl}/api/profile/${userId}`, { cache: 'no-store' });

    if (!res.ok) return null;

    return res.json();
  } catch (err) {
    console.error('Failed to fetch profile', err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const data = await getProfile(params.userId);

  if (!data?.user) {
    return { title: 'Profile Not Found' };
  }

  return { title: data.user.name };
}

export default async function PublicProfilePage({ params }) {
  const data = await getProfile(params.userId);

  if (!data?.user) {
    notFound();
  }

  const { user, ownedProjects, memberProjects, stats } = data;
  const session = await getServerSession(authOptions);
  const isOwnProfile = session?.user?.id === params.userId;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-xl p-6 lg:sticky lg:top-20">
            {user.avatar ? (
              <Image
                src={user.avatar}
                alt={user.name}
                width={56}
                height={56}
                className="rounded-full"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-900 text-lg font-semibold text-white">
                {user.name?.[0]?.toUpperCase() || '?'}
              </div>
            )}

            <h1 className="text-base font-semibold text-gray-900 mt-3">{user.name}</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Joined{' '}
              {new Date(user.createdAt).toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </p>

            {user.bio && (
              <p className="text-sm text-gray-500 leading-relaxed text-left mt-3">{user.bio}</p>
            )}

            {isOwnProfile && (
              <Link
                href="/profile/edit"
                className="inline-flex items-center justify-center w-full gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors mt-4"
              >
                Edit Profile
              </Link>
            )}

            <div className="grid grid-cols-2 gap-2 mt-5">
              <div className="bg-gray-50 border border-gray-100 rounded-lg p-3">
                <p className="text-xl font-semibold text-gray-900">{stats.ownedCount}</p>
                <p className="text-xs text-gray-500">Owned</p>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-lg p-3">
                <p className="text-xl font-semibold text-gray-900">{stats.memberCount}</p>
                <p className="text-xs text-gray-500">Joined</p>
              </div>
            </div>

            {user.skills && user.skills.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                  Skills
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {user.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {(user.githubUrl || user.portfolioUrl) && (
              <div className="flex flex-col gap-2 mt-5">
                {user.githubUrl && (
                  <a
                    href={user.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                  >
                    🐙 GitHub
                  </a>
                )}
                {user.portfolioUrl && (
                  <a
                    href={user.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                  >
                    🔗 Portfolio
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="mb-10">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Projects owned</h2>
            {ownedProjects.length === 0 ? (
              <p className="text-sm text-gray-400">No projects owned yet.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {ownedProjects.map((project) => (
                  <ProjectCard key={project._id} project={project} />
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Projects joined</h2>
            {memberProjects.length === 0 ? (
              <p className="text-sm text-gray-400">Not a member of any projects yet.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {memberProjects.map((project) => (
                  <ProjectCard key={project._id} project={project} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
