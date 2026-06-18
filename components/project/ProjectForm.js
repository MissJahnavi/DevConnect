'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ui/Toast';

const TECH_SUGGESTIONS = [
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'MongoDB',
  'PostgreSQL',
  'TypeScript',
  'JavaScript',
  'Tailwind',
  'Docker',
  'GraphQL',
];

const ROLE_SUGGESTIONS = [
  'Frontend',
  'Backend',
  'Full Stack',
  'ML Engineer',
  'Mobile',
  'DevOps',
  'UI/UX Designer',
  'Data Engineer',
];

const TITLE_MAX = 100;
const DESCRIPTION_MAX = 3000;

export default function ProjectForm({ initialData }) {
  const router = useRouter();
  const { addToast } = useToast();
  const isEdit = !!initialData;

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [techStack, setTechStack] = useState(initialData?.techStack || []);
  const [rolesNeeded, setRolesNeeded] = useState(initialData?.rolesNeeded || []);
  const [status, setStatus] = useState(initialData?.status || 'open');
  const [difficulty, setDifficulty] = useState(initialData?.difficulty || 'intermediate');
  const [githubUrl, setGithubUrl] = useState(initialData?.githubUrl || '');
  const [liveUrl, setLiveUrl] = useState(initialData?.liveUrl || '');

  const [techInput, setTechInput] = useState('');
  const [roleInput, setRoleInput] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const addTech = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    if (techStack.some((t) => t.toLowerCase() === trimmed.toLowerCase())) return;
    setTechStack([...techStack, trimmed]);
    setTechInput('');
  };

  const removeTech = (value) => {
    setTechStack(techStack.filter((t) => t !== value));
  };

  const addRole = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    if (rolesNeeded.some((r) => r.toLowerCase() === trimmed.toLowerCase())) return;
    setRolesNeeded([...rolesNeeded, trimmed]);
    setRoleInput('');
  };

  const removeRole = (value) => {
    setRolesNeeded(rolesNeeded.filter((r) => r !== value));
  };

  const handleTechKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTech(techInput);
    }
  };

  const handleRoleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addRole(roleInput);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Title is required.');
      return;
    }

    if (!description.trim()) {
      setError('Description is required.');
      return;
    }

    if (techStack.length < 1) {
      setError('At least one technology is required.');
      return;
    }

    setLoading(true);

    try {
      const url = isEdit ? `/api/projects/${initialData._id}` : '/api/projects';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          techStack,
          rolesNeeded,
          status,
          difficulty,
          githubUrl,
          liveUrl,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Something went wrong. Please try again.');
        return;
      }

      addToast(
        isEdit ? 'Project updated successfully.' : 'Project posted successfully.',
        'success'
      );

      const projectId = isEdit ? initialData._id : data.project._id;
      router.push(`/projects/${projectId}`);
      router.refresh();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5">
          {error}
        </div>
      )}

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="title" className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
            Project title
          </label>
          <span className="text-xs text-gray-400">
            {title.length}/{TITLE_MAX}
          </span>
        </div>
        <input
          id="title"
          type="text"
          required
          maxLength={TITLE_MAX}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. AI-powered recipe finder"
          className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="description" className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
            Description
          </label>
          <span className="text-xs text-gray-400">
            {description.length}/{DESCRIPTION_MAX}
          </span>
        </div>
        <textarea
          id="description"
          required
          rows={6}
          maxLength={DESCRIPTION_MAX}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your project, its goals, and what you're building…"
          className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
          Tech stack
        </label>
        <div className="flex flex-wrap gap-2 mb-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-md"
            >
              {tech}
              <button
                type="button"
                onClick={() => removeTech(tech)}
                className="text-indigo-400 hover:text-indigo-700"
                aria-label={`Remove ${tech}`}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={handleTechKeyDown}
            placeholder="Add a technology and press Enter"
            className="flex-1 px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
          />
          <button
            type="button"
            onClick={() => addTech(techInput)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {TECH_SUGGESTIONS.filter((t) => !techStack.includes(t)).map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => addTech(tech)}
              className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-md hover:bg-gray-200 transition-colors"
            >
              + {tech}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
          Roles needed
        </label>
        <div className="flex flex-wrap gap-2 mb-2">
          {rolesNeeded.map((role) => (
            <span
              key={role}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-md"
            >
              {role}
              <button
                type="button"
                onClick={() => removeRole(role)}
                className="text-indigo-400 hover:text-indigo-700"
                aria-label={`Remove ${role}`}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={roleInput}
            onChange={(e) => setRoleInput(e.target.value)}
            onKeyDown={handleRoleKeyDown}
            placeholder="Add a role and press Enter"
            className="flex-1 px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
          />
          <button
            type="button"
            onClick={() => addRole(roleInput)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {ROLE_SUGGESTIONS.filter((r) => !rolesNeeded.includes(r)).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => addRole(role)}
              className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-md hover:bg-gray-200 transition-colors"
            >
              + {role}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="status" className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
          >
            <option value="open">Open</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="difficulty" className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
            Difficulty
          </label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="githubUrl" className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
            GitHub URL (optional)
          </label>
          <input
            id="githubUrl"
            type="url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/your/repo"
            className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="liveUrl" className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
            Live URL (optional)
          </label>
          <input
            id="liveUrl"
            type="url"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            placeholder="https://your-project.com"
            className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading
          ? isEdit
            ? 'Saving…'
            : 'Posting…'
          : isEdit
          ? 'Save changes'
          : 'Post project'}
      </button>
    </form>
  );
}
