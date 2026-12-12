export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded bg-slate-200/75 ${className}`} />
}

export function ResultsSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading analysis results">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded-lg border border-slate-200 bg-white p-5">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="mt-3 h-7 w-32" />
            <Skeleton className="mt-2 h-3 w-40" />
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="mt-4 h-56 w-full" />
      </div>
    </div>
  )
}
