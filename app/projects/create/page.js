import ProjectForm from '@/components/project/ProjectForm';

export const metadata = {
  title: 'Post a Project',
};

export default function CreateProjectPage() {
  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Post a Project</h1>
      <p className="text-sm text-gray-500 mt-1">
        Share your side project and let other developers know what roles you need.
      </p>

      <div className="bg-white border border-gray-200 rounded-xl p-5 mt-8">
        <ProjectForm />
      </div>
    </div>
  );
}
