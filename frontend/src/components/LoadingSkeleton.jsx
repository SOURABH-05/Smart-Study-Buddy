export default function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" role="status" aria-label="Loading study material...">
      {/* Explanation skeleton */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="skeleton w-10 h-10 rounded-xl" />
          <div className="skeleton w-48 h-5 rounded" />
        </div>
        <div className="space-y-2">
          <div className="skeleton w-full h-4 rounded" />
          <div className="skeleton w-full h-4 rounded" />
          <div className="skeleton w-5/6 h-4 rounded" />
          <div className="skeleton w-4/6 h-4 rounded" />
        </div>
      </div>

      {/* Key Points skeleton */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="skeleton w-10 h-10 rounded-xl" />
          <div className="skeleton w-36 h-5 rounded" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="skeleton w-5 h-5 rounded-full flex-shrink-0" />
              <div className="skeleton flex-1 h-4 rounded" style={{ width: `${75 + i * 5}%` }} />
            </div>
          ))}
        </div>
      </div>

      {/* Quiz skeleton */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="skeleton w-10 h-10 rounded-xl" />
          <div className="skeleton w-44 h-5 rounded" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton w-full h-14 rounded-xl" />
          ))}
        </div>
      </div>

      {/* Memory Tips skeleton */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="skeleton w-10 h-10 rounded-xl" />
          <div className="skeleton w-40 h-5 rounded" />
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton w-full h-10 rounded-xl" />
          ))}
        </div>
      </div>

      <span className="sr-only">Loading...</span>
    </div>
  );
}
