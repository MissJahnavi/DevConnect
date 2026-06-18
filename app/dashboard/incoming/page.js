'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import IncomingApplicationCard from '@/components/application/IncomingApplicationCard';

export default function DashboardIncomingPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchIncoming = async () => {
      try {
        const res = await fetch('/api/applications/incoming');
        if (res.ok) {
          const data = await res.json();
          if (active) setApplications(data.applications || []);
        }
      } catch (err) {
        console.error('Failed to fetch incoming applications', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchIncoming();

    return () => {
      active = false;
    };
  }, []);

  const handleDecision = (applicationId, status) => {
    setApplications((prev) =>
      prev.map((a) => (a._id === applicationId ? { ...a, status } : a))
    );
  };

  const groupedByProject = applications.reduce((acc, application) => {
    const projectId = application.project?._id || 'unknown';
    if (!acc[projectId]) {
      acc[projectId] = {
        project: application.project,
        applications: [],
      };
    }
    acc[projectId].applications.push(application);
    return acc;
  }, {});

  const groups = Object.values(groupedByProject);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-8">
        Incoming Applications
      </h1>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-40 bg-gray-100 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : groups.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-3xl mb-3">○</p>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">No incoming applications</h3>
          <p className="text-sm text-gray-400 mb-5">
            When developers apply to your projects, they&apos;ll show up here.
          </p>
          <Link
            href="/projects/create"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Post a Project
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {groups.map((group) => {
            const pendingCount = group.applications.filter((a) => a.status === 'pending').length;

            return (
              <div key={group.project?._id || Math.random()}>
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                  <Link
                    href={`/projects/${group.project?._id}`}
                    className="text-lg font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
                  >
                    {group.project?.title}
                  </Link>
                  {pendingCount > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-100 rounded-md">
                      {pendingCount} pending
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {group.applications.map((application) => (
                    <IncomingApplicationCard
                      key={application._id}
                      application={application}
                      onDecision={handleDecision}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
