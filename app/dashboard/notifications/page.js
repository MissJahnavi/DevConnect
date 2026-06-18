'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const TYPE_ICONS = {
  applied: '📨',
  accepted: '✓',
  rejected: '✕',
};

export default function DashboardNotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchAndMarkRead = async () => {
      try {
        const res = await fetch('/api/notifications');
        if (res.ok) {
          const data = await res.json();
          if (active) setNotifications(data.notifications || []);
        }

        await fetch('/api/notifications/read', { method: 'PUT' });
      } catch (err) {
        console.error('Failed to fetch notifications', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchAndMarkRead();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-8">Notifications</h1>

      {loading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 bg-gray-100 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-3xl mb-3">○</p>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">No notifications yet</h3>
          <p className="text-sm text-gray-400 mb-5">
            You&apos;ll see updates here when something happens with your projects or
            applications.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Browse Projects
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {notifications.map((notification) => (
            <Link
              key={notification._id}
              href={notification.link || '#'}
              className={`flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-all ${
                !notification.read ? 'bg-indigo-50/30 border-l-2 border-l-indigo-500' : ''
              }`}
            >
              <span className="text-sm shrink-0">{TYPE_ICONS[notification.type] || '📨'}</span>
              <div>
                <p className="text-sm text-gray-700">{notification.message}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(notification.createdAt).toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
