'use client';

import Link from 'next/link';

const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    classes: 'text-amber-700 bg-amber-50 border-amber-100',
  },
  accepted: {
    label: 'Accepted',
    classes: 'text-green-700 bg-green-50 border-green-100',
  },
  rejected: {
    label: 'Not accepted',
    classes: 'text-gray-500 bg-gray-50 border-gray-200',
  },
};

function truncate(text, length) {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '…';
}

export default function ApplicationCard({ application, onWithdraw }) {
  const config = STATUS_CONFIG[application.status] || STATUS_CONFIG.pending;
  const project = application.project || {};

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-md ${config.classes}`}>
          {config.label}
        </span>
        <span className="text-xs text-gray-400">
          {new Date(application.createdAt).toLocaleDateString()}
        </span>
      </div>

      <Link
        href={`/projects/${project._id}`}
        className="block text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors mt-3"
      >
        {project.title}
      </Link>

      <p className="text-xs text-gray-500 mt-1">
        Applied as <span className="font-medium text-gray-700">{application.role}</span>
      </p>

      <p className="text-sm text-gray-500 leading-relaxed mt-2">
        {truncate(application.message, 140)}
      </p>

      {application.status === 'pending' && onWithdraw && (
        <button
          onClick={() => onWithdraw(application._id)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors mt-4"
        >
          Withdraw
        </button>
      )}
    </div>
  );
}
