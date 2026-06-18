export default function ProjectsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="h-7 w-56 bg-gray-100 animate-pulse rounded" />
          <div className="mt-2 h-4 w-72 bg-gray-100 animate-pulse rounded" />
        </div>
        <div className="h-9 w-36 bg-gray-100 animate-pulse rounded-lg" />
      </div>

      <div className="h-16 bg-gray-100 animate-pulse rounded-xl" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex gap-1.5 mb-3">
              <div className="h-4 w-16 bg-gray-100 animate-pulse rounded-md" />
              <div className="h-4 w-20 bg-gray-100 animate-pulse rounded-md" />
            </div>
            <div className="h-4 w-3/4 bg-gray-100 animate-pulse rounded" />
            <div className="mt-3 h-3 w-full bg-gray-100 animate-pulse rounded" />
            <div className="mt-1 h-3 w-5/6 bg-gray-100 animate-pulse rounded" />
            <div className="mt-4 flex gap-1.5">
              <div className="h-4 w-14 bg-gray-100 animate-pulse rounded-md" />
              <div className="h-4 w-14 bg-gray-100 animate-pulse rounded-md" />
              <div className="h-4 w-14 bg-gray-100 animate-pulse rounded-md" />
            </div>
            <div className="border-t border-gray-100 mt-4 pt-3 flex items-center justify-between">
              <div className="h-5 w-24 bg-gray-100 animate-pulse rounded-full" />
              <div className="h-3 w-16 bg-gray-100 animate-pulse rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
