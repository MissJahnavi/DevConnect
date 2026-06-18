import { redirect, notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import ProjectForm from '@/components/project/ProjectForm';

export const metadata = {
  title: 'Edit Project',
};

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

export default async function EditProjectPage({ params }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const project = await getProject(params.id);

  if (!project) {
    notFound();
  }

  if (project.owner?._id?.toString() !== session.user.id) {
    redirect(`/projects/${params.id}`);
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Edit Project</h1>
      <p className="text-sm text-gray-500 mt-1">Update your project details below.</p>

      <div className="bg-white border border-gray-200 rounded-xl p-5 mt-8">
        <ProjectForm initialData={project} />
      </div>
    </div>
  );
}
