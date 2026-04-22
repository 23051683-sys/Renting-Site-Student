function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="h-44 animate-pulse rounded-xl bg-indigo-100 dark:bg-slate-800" />
      <div className="mt-4 space-y-3">
        <div className="h-4 w-3/4 animate-pulse rounded bg-indigo-100 dark:bg-slate-800" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-indigo-100 dark:bg-slate-800" />
        <div className="h-10 w-full animate-pulse rounded bg-indigo-100 dark:bg-slate-800" />
      </div>
    </div>
  )
}

export default SkeletonCard
