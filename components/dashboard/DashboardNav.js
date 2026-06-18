'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/projects', label: 'My Projects' },
  { href: '/dashboard/applications', label: 'My Applications' },
  { href: '/dashboard/incoming', label: 'Incoming' },
  { href: '/dashboard/saved', label: 'Saved' },
  { href: '/dashboard/notifications', label: 'Notifications' },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-0.5 sticky top-20">
      {NAV_LINKS.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={
              isActive
                ? 'flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-lg'
                : 'flex items-center gap-2.5 px-3 py-2 text-sm text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors'
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
