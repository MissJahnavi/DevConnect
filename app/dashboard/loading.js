export default function DashboardLoading() {
  return (
    <div>
      <div className="h-7 w-72 bg-gray-100 animate-pulse rounded" />
      <div className="mt-2 h-4 w-96 bg-gray-100 animate-pulse rounded" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="h-7 w-12 bg-gray-100 animate-pulse rounded" />
            <div className="mt-2 h-3 w-24 bg-gray-100 animate-pulse rounded" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="h-5 w-40 bg-gray-100 animate-pulse rounded" />
            {Array.from({ length: 3 }).map((_, j) => (
              <div key={j} className="h-16 bg-gray-100 animate-pulse rounded-xl" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
