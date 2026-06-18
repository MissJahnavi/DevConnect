import Link from 'next/link';
import ProjectCard from '@/components/project/ProjectCard';

async function getFeaturedProjects() {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/projects?status=open&page=1`, {
      next: { revalidate: 120 },
    });

    if (!res.ok) return [];

    const data = await res.json();
    return (data.projects || []).slice(0, 6);
  } catch (err) {
    console.error('Failed to fetch featured projects', err);
    return [];
  }
}

export default async function HomePage() {
  const projects = await getFeaturedProjects();

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
            Now in public beta
          </span>
          <h1 className="text-5xl font-semibold text-gray-900 tracking-tight leading-tight mt-5">
            Build something great with developers like you
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mt-4">
            DevConnect helps you find side projects to join, post your own ideas, and team up
            with developers who share your skills and ambitions.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors"
            >
              Browse Projects
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-lg font-semibold text-gray-900 text-center">How it works</h2>
          <p className="text-sm text-gray-500 text-center mt-1">
            Three simple steps to your next collaboration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <p className="text-xs font-medium text-gray-400 mb-2">Step 01</p>
              <h3 className="text-sm font-semibold text-gray-900">Post or browse projects</h3>
              <p className="text-sm text-gray-500 mt-1.5">
                Share your side project and the roles you need, or explore projects that match
                your skills.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-400 mb-2">Step 02</p>
              <h3 className="text-sm font-semibold text-gray-900">Apply with a message</h3>
              <p className="text-sm text-gray-500 mt-1.5">
                Found a project you like? Apply for a role and tell the owner why you&apos;d be a
                great fit.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-400 mb-2">Step 03</p>
              <h3 className="text-sm font-semibold text-gray-900">Get accepted and build</h3>
              <p className="text-sm text-gray-500 mt-1.5">
                Project owners review applicants and add accepted members to the team. Time to
                ship.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAFA] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Featured projects</h2>
            <Link href="/projects" className="text-sm text-indigo-600 hover:text-indigo-700">
              View all →
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-3xl mb-3">○</p>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">No projects yet</h3>
              <p className="text-sm text-gray-400 mb-5">Be the first to post a project.</p>
              <Link
                href="/projects/create"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Post a Project
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-white border-t border-gray-100">
        <div className="max-w-xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">
            Ready to start building?
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Create your free account and start collaborating with developers worldwide.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors mt-6"
          >
            Get started
          </Link>
        </div>
      </section>
    </div>
  );
}
