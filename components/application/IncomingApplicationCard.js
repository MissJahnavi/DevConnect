'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useToast } from '@/components/ui/Toast';

const STATUS_CONFIG = {
  accepted: { label: 'Accepted', classes: 'text-green-700 bg-green-50 border-green-100' },
  rejected: { label: 'Not accepted', classes: 'text-gray-500 bg-gray-50 border-gray-200' },
};

export default function IncomingApplicationCard({ application, onDecision }) {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const applicant = application.applicant || {};

  const handleDecision = async (status) => {
    setLoading(true);

    try {
      const res = await fetch(`/api/applications/${application._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      const data = await res.json();

      if (!res.ok) {
        addToast(data.message || 'Failed to update application.', 'error');
        return;
      }

      addToast(
        status === 'accepted' ? 'Applicant accepted.' : 'Applicant declined.',
        'success'
      );

      if (onDecision) {
        onDecision(application._id, status);
      }
    } catch (err) {
      addToast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {applicant.avatar ? (
            <Image
              src={applicant.avatar}
              alt={applicant.name || 'Applicant'}
              width={36}
              height={36}
              className="rounded-full"
            />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-xs font-semibold text-white">
              {applicant.name?.[0]?.toUpperCase() || '?'}
            </div>
          )}
          <div>
            <Link
              href={`/profile/${applicant._id}`}
              className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
            >
              {applicant.name}
            </Link>
            <p className="text-xs text-gray-400 mt-0.5">
              {new Date(application.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {application.status !== 'pending' && (
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-md ${
              (STATUS_CONFIG[application.status] || {}).classes
            }`}
          >
            {(STATUS_CONFIG[application.status] || {}).label}
          </span>
        )}
      </div>

      <div className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm text-gray-600 mt-3">
        Applying for: <span className="font-medium text-gray-900">{application.role}</span>
      </div>

      {applicant.skills && applicant.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {applicant.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-md"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm text-gray-600 whitespace-pre-wrap mt-3">
        {application.message}
      </div>

      {applicant.githubUrl && (
        <a
          href={applicant.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm text-indigo-600 hover:text-indigo-700 mt-3"
        >
          View GitHub profile →
        </a>
      )}

      {application.status === 'pending' && (
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => handleDecision('accepted')}
            disabled={loading}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Accept
          </button>
          <button
            onClick={() => handleDecision('rejected')}
            disabled={loading}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Pass
          </button>
        </div>
      )}
    </div>
  );
}
