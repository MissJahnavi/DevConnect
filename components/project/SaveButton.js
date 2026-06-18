'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ui/Toast';

export default function SaveButton({ projectId, initialSaved }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { addToast } = useToast();
  const [saved, setSaved] = useState(initialSaved || false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialSaved !== undefined) return;
    if (status !== 'authenticated') return;

    let active = true;

    const checkSaved = async () => {
      try {
        const res = await fetch(`/api/saved/${projectId}`);
        if (!res.ok) return;
        const data = await res.json();
        if (active) setSaved(data.saved);
      } catch (err) {
        console.error('Failed to check saved status', err);
      }
    };

    checkSaved();

    return () => {
      active = false;
    };
  }, [projectId, initialSaved, status]);

  const handleToggle = async () => {
    if (!session?.user) {
      router.push('/login');
      return;
    }

    const previous = saved;
    setSaved(!previous);
    setLoading(true);

    try {
      const res = await fetch(`/api/saved/${projectId}`, { method: 'POST' });

      if (!res.ok) {
        throw new Error('Failed to update saved status');
      }
    } catch (err) {
      setSaved(previous);
      addToast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
        saved
          ? 'text-indigo-600 bg-indigo-50 border-indigo-100 hover:bg-indigo-100'
          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
      }`}
    >
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}
