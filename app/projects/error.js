'use client';

import { useEffect } from 'react';

export default function ProjectsError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <p className="text-3xl mb-3">○</p>
      <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">
        Failed to load projects
      </h2>
      <p className="text-sm text-gray-500 mt-2">Something went wrong while fetching projects.</p>
      <button
        onClick={() => reset()}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors mt-6"
      >
        Try again
      </button>
    </div>
  );
}
