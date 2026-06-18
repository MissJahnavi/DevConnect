'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ui/Toast';

const MESSAGE_MAX = 500;
const MESSAGE_MIN = 20;

export default function ApplyModal({ project }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { addToast } = useToast();

  const [checking, setChecking] = useState(true);
  const [application, setApplication] = useState(null);
  const [open, setOpen] = useState(false);

  const [role, setRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [withdrawLoading, setWithdrawLoading] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;

    if (status !== 'authenticated') {
      setChecking(false);
      return;
    }

    let active = true;

    const checkApplication = async () => {
      try {
        const res = await fetch(`/api/applications/check?projectId=${project._id}`);
        const data = await res.json();
        if (active) {
          if (data.applied) {
            setApplication(data.application);
          }
        }
      } catch (err) {
        console.error('Failed to check application status', err);
      } finally {
        if (active) setChecking(false);
      }
    };

    checkApplication();

    return () => {
      active = false;
    };
  }, [project._id, status]);

  const handleWithdraw = async () => {
    if (!application) return;

    const confirmed = window.confirm('Are you sure you want to withdraw your application?');
    if (!confirmed) return;

    setWithdrawLoading(true);

    try {
      const res = await fetch(`/api/applications/${application._id}`, { method: 'DELETE' });
      const data = await res.json();

      if (!res.ok) {
        addToast(data.message || 'Failed to withdraw application.', 'error');
        return;
      }

      addToast('Application withdrawn.', 'success');
      setApplication(null);
    } catch (err) {
      addToast('Something went wrong. Please try again.', 'error');
    } finally {
      setWithdrawLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const finalRole = role === 'custom' ? customRole.trim() : role;

    if (!finalRole) {
      setError('Please select or enter a role.');
      return;
    }

    if (message.length < MESSAGE_MIN || message.length > MESSAGE_MAX) {
      setError(`Message must be between ${MESSAGE_MIN} and ${MESSAGE_MAX} characters.`);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: project._id,
          role: finalRole,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Something went wrong. Please try again.');
        return;
      }

      setSuccess(true);
      setApplication(data.application);

      setTimeout(() => {
        setOpen(false);
        setSuccess(false);
        router.refresh();
      }, 2000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || checking) {
    return <div className="h-9 w-36 bg-gray-100 animate-pulse rounded-lg" />;
  }

  if (status !== 'authenticated') {
    return (
      <button
        onClick={() => router.push('/login')}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors"
      >
        Sign in to Apply
      </button>
    );
  }

  if (application) {
    const STATUS_LABELS = {
      pending: {
        text: 'Application pending',
        classes: 'text-amber-700 bg-amber-50 border-amber-100',
      },
      accepted: {
        text: 'Application accepted',
        classes: 'text-green-700 bg-green-50 border-green-100',
      },
      rejected: {
        text: 'Application not accepted',
        classes: 'text-gray-500 bg-gray-50 border-gray-200',
      },
    };

    const config = STATUS_LABELS[application.status] || STATUS_LABELS.pending;

    return (
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-md ${config.classes}`}>
          {config.text}
        </span>
        {application.status === 'pending' && (
          <button
            onClick={handleWithdraw}
            disabled={withdrawLoading}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {withdrawLoading ? 'Withdrawing…' : 'Withdraw'}
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors"
      >
        Apply to Join
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-lg p-6 max-h-[90vh] overflow-y-auto">
            {success ? (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600 text-lg border border-green-100">
                  ✓
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mt-4">Application sent</h3>
                <p className="text-sm text-gray-500 mt-1">
                  The project owner will review your application soon.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Apply to join &quot;{project.title}&quot;
                  </h3>
                  <button
                    onClick={() => setOpen(false)}
                    className="p-2 text-gray-400 rounded-md hover:bg-gray-100 hover:text-gray-600 transition-colors"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 mb-4">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Role
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {(project.rolesNeeded || []).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                            role === r
                              ? 'border-indigo-200 text-indigo-700 bg-indigo-50'
                              : 'border-gray-200 text-gray-600 bg-white hover:bg-gray-50'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setRole('custom')}
                        className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                          role === 'custom'
                            ? 'border-indigo-200 text-indigo-700 bg-indigo-50'
                            : 'border-gray-200 text-gray-600 bg-white hover:bg-gray-50'
                        }`}
                      >
                        Other
                      </button>
                    </div>
                    {role === 'custom' && (
                      <input
                        type="text"
                        value={customRole}
                        onChange={(e) => setCustomRole(e.target.value)}
                        placeholder="Enter your desired role"
                        className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                      />
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
                        Message
                      </label>
                      <span className="text-xs text-gray-400">
                        {message.length}/{MESSAGE_MAX}
                      </span>
                    </div>
                    <textarea
                      rows={4}
                      maxLength={MESSAGE_MAX}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell the project owner why you'd be a great fit (min 20 characters)…"
                      className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Submitting…' : 'Submit Application'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
