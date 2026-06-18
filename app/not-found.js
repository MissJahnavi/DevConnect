import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <p className="text-3xl mb-3">○</p>
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Page not found</h1>
      <p className="text-sm text-gray-500 mt-2">
        We couldn&apos;t find the page you&apos;re looking for. It may have been moved or no
        longer exists.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-950 transition-colors"
        >
          Browse Projects
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
