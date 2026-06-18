'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';

const STATUS_OPTIONS = ['open', 'in-progress', 'completed'];

const TECH_OPTIONS = [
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

const ROLE_OPTIONS = [
  'Frontend',
  'Backend',
  'Full Stack',
  'ML Engineer',
  'Mobile',
  'DevOps',
  'UI/UX Designer',
  'Data Engineer',
];

export default function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const value = e.target.elements.search.value;
    updateFilter('search', value);
  };

  const hasActiveFilters =
    searchParams.get('search') ||
    searchParams.get('status') ||
    searchParams.get('tech') ||
    searchParams.get('role');

  const clearAll = () => {
    router.push(pathname);
  };

  return (
    <div className="flex flex-col gap-4 bg-white border border-gray-200 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between">
      <form onSubmit={handleSearchSubmit} className="flex-1">
        <input
          type="text"
          name="search"
          defaultValue={searchParams.get('search') || ''}
          placeholder="Search projects…"
          className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
        />
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={searchParams.get('status') || ''}
          onChange={(e) => updateFilter('status', e.target.value)}
          className="px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
        >
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status.replace('-', ' ')}
            </option>
          ))}
        </select>

        <select
          value={searchParams.get('tech') || ''}
          onChange={(e) => updateFilter('tech', e.target.value)}
          className="px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
        >
          <option value="">All tech</option>
          {TECH_OPTIONS.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>

        <select
          value={searchParams.get('role') || ''}
          onChange={(e) => updateFilter('role', e.target.value)}
          className="px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
        >
          <option value="">All roles</option>
          {ROLE_OPTIONS.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-gray-500 text-sm font-medium rounded-md hover:bg-gray-100 hover:text-gray-700 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}
