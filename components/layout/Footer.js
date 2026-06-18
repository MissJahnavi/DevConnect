import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="text-base font-semibold text-gray-900 tracking-tight">
            DevConnect
          </Link>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link href="/projects" className="hover:text-gray-900 transition-colors">
              Browse Projects
            </Link>
            <Link href="/register" className="hover:text-gray-900 transition-colors">
              Join
            </Link>
            <Link href="/login" className="hover:text-gray-900 transition-colors">
              Sign in
            </Link>
          </div>
          <p className="text-xs text-gray-400">© {year} DevConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
