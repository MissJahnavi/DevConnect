export default function ProjectDetailLoading() {
  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <div className="flex gap-1.5 mb-4">
        <div className="h-4 w-16 bg-gray-100 animate-pulse rounded-md" />
        <div className="h-4 w-24 bg-gray-100 animate-pulse rounded-md" />
      </div>

      <div className="h-7 w-2/3 bg-gray-100 animate-pulse rounded" />

      <div className="h-16 bg-gray-100 animate-pulse rounded-xl mt-6" />

      <div className="mt-8 space-y-2">
        <div className="h-5 w-40 bg-gray-100 animate-pulse rounded" />
        <div className="h-3 w-full bg-gray-100 animate-pulse rounded" />
        <div className="h-3 w-full bg-gray-100 animate-pulse rounded" />
        <div className="h-3 w-3/4 bg-gray-100 animate-pulse rounded" />
      </div>

      <div className="mt-8 flex gap-1.5">
        <div className="h-4 w-16 bg-gray-100 animate-pulse rounded-md" />
        <div className="h-4 w-16 bg-gray-100 animate-pulse rounded-md" />
        <div className="h-4 w-16 bg-gray-100 animate-pulse rounded-md" />
      </div>
    </div>
  );
}
