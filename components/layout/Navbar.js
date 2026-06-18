'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import NotificationBell from '@/components/dashboard/NotificationBell';

export default function Navbar() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 h-14 px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-base font-semibold text-gray-900 tracking-tight">
          DevConnect
        </Link>
        <Link
          href="/projects"
          className="hidden text-sm text-gray-500 hover:text-gray-900 transition-colors sm:block"
        >
          Browse Projects
        </Link>
      </div>

      <div className="flex items-center gap-3">
        {status !== 'authenticated' ? (
          <>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-3 py-1.5 text-gray-500 text-sm font-medium rounded-md hover:bg-gray-100 hover:text-gray-700 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors"
            >
              Get started
            </Link>
          </>
        ) : (
          <>
            <NotificationBell />
            <div className="relative" ref={ref}>
              <button
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full"
                aria-label="Open user menu"
              >
                {session.user.avatar ? (
                  <Image
                    src={session.user.avatar}
                    alt={session.user.name || 'User'}
                    width={32}
                    height={32}
                    className="rounded-full border border-gray-200"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-xs font-semibold text-white">
                    {session.user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                )}
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-md py-1 divide-y divide-gray-50 z-50">
                  <div className="px-4 py-2.5">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {session.user.name}
                    </p>
                    <p className="text-xs text-gray-400 truncate">{session.user.email}</p>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href={`/profile/${session.user.id}`}
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                    >
                      My Profile
                    </Link>
                    <Link
                      href="/projects/create"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                    >
                      Post a Project
                    </Link>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => signOut({ callbackUrl: '/' })}
                      className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
}
