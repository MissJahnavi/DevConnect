import Link from 'next/link';
import FilterBar from '@/components/project/FilterBar';
import ProjectCard from '@/components/project/ProjectCard';

export const metadata = {
  title: 'Browse Projects',
};

async function getProjects(searchParams) {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
  const params = new URLSearchParams();

  if (searchParams.search) params.set('search', searchParams.search);
  if (searchParams.status) params.set('status', searchParams.status);
  if (searchParams.tech) params.set('tech', searchParams.tech);
  if (searchParams.role) params.set('role', searchParams.role);
  if (searchParams.page) params.set('page', searchParams.page);

  try {
    const res = await fetch(`${baseUrl}/api/projects?${params.toString()}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      return { projects: [], total: 0, page: 1, totalPages: 1, hasMore: false };
    }

    return res.json();
  } catch (err) {
    console.error('Failed to fetch projects', err);
    return { projects: [], total: 0, page: 1, totalPages: 1, hasMore: false };
  }
}

export default async function ProjectsPage({ searchParams }) {
  const data = await getProjects(searchParams);
  const { projects, page, totalPages } = data;

  const hasActiveFilters =
    searchParams.search || searchParams.status || searchParams.tech || searchParams.role;

  const buildPageHref = (targetPage) => {
    const params = new URLSearchParams();
    if (searchParams.search) params.set('search', searchParams.search);
    if (searchParams.status) params.set('status', searchParams.status);
    if (searchParams.tech) params.set('tech', searchParams.tech);
    if (searchParams.role) params.set('role', searchParams.role);
    params.set('page', targetPage.toString());
    return `/projects?${params.toString()}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Browse Projects</h1>
          <p className="text-sm text-gray-500 mt-1">
            Find a side project to join and start building together.
          </p>
        </div>
        <Link
          href="/projects/create"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors"
        >
          Post a Project
        </Link>
      </div>

      <FilterBar />

      {projects.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-3xl mb-3">○</p>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">No projects found</h3>
          <p className="text-sm text-gray-400 mb-5">
            {hasActiveFilters
              ? 'Try adjusting your filters or search terms.'
              : 'Be the first to post a project on DevConnect.'}
          </p>
          <Link
            href="/projects/create"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Post a Project
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <Link
                href={buildPageHref(Math.max(page - 1, 1))}
                className={`inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors ${
                  page <= 1 ? 'pointer-events-none opacity-40' : ''
                }`}
                aria-disabled={page <= 1}
              >
                Previous
              </Link>
              <span className="text-sm text-gray-500">
                Page {page} of {totalPages}
              </span>
              <Link
                href={buildPageHref(Math.min(page + 1, totalPages))}
                className={`inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors ${
                  page >= totalPages ? 'pointer-events-none opacity-40' : ''
                }`}
                aria-disabled={page >= totalPages}
              >
                Next
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}
