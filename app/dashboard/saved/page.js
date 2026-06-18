'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ProjectCard from '@/components/project/ProjectCard';

export default function DashboardSavedPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchSaved = async () => {
      try {
        const res = await fetch('/api/saved');
        if (res.ok) {
          const data = await res.json();
          if (active) setProjects(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error('Failed to fetch saved projects', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchSaved();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-8">Saved Projects</h1>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-48 bg-gray-100 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-3xl mb-3">○</p>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">No saved projects</h3>
          <p className="text-sm text-gray-400 mb-5">
            Save projects you&apos;re interested in to find them here later.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Browse Projects
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
