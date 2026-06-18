'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ApplicationCard from '@/components/application/ApplicationCard';
import { useToast } from '@/components/ui/Toast';

export default function DashboardApplicationsPage() {
  const { addToast } = useToast();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchApplications = async () => {
      try {
        const res = await fetch('/api/applications');
        if (res.ok) {
          const data = await res.json();
          if (active) setApplications(data.applications || []);
        }
      } catch (err) {
        console.error('Failed to fetch applications', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchApplications();

    return () => {
      active = false;
    };
  }, []);

  const handleWithdraw = async (applicationId) => {
    const confirmed = window.confirm('Are you sure you want to withdraw this application?');
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/applications/${applicationId}`, { method: 'DELETE' });
      const data = await res.json();

      if (!res.ok) {
        addToast(data.message || 'Failed to withdraw application.', 'error');
        return;
      }

      setApplications((prev) => prev.filter((a) => a._id !== applicationId));
      addToast('Application withdrawn.', 'success');
    } catch (err) {
      addToast('Something went wrong. Please try again.', 'error');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-8">My Applications</h1>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 bg-gray-100 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-3xl mb-3">○</p>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">No applications yet</h3>
          <p className="text-sm text-gray-400 mb-5">
            Browse projects and apply to join a team that fits your skills.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Browse Projects
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {applications.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
              onWithdraw={handleWithdraw}
            />
          ))}
        </div>
      )}
    </div>
  );
}
