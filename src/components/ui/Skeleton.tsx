'use client'

function SkeletonBase({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-zinc-200 dark:bg-zinc-700 rounded ${className}`}
      aria-hidden="true"
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <SkeletonBase className="h-8 w-8 rounded-lg" />
        <SkeletonBase className="h-5 w-16" />
      </div>
      <SkeletonBase className="h-8 w-24 mb-2" />
      <SkeletonBase className="h-4 w-32" />
    </div>
  )
}

export function SkeletonChart() {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <SkeletonBase className="h-5 w-40 mb-4" />
      <SkeletonBase className="h-64 w-full rounded-lg" />
    </div>
  )
}

export function SkeletonTableRow() {
  return (
    <div className="flex items-center gap-4 py-3 px-4 border-b border-zinc-100 dark:border-zinc-800">
      <SkeletonBase className="h-4 w-36" />
      <SkeletonBase className="h-4 w-16" />
      <SkeletonBase className="h-4 w-24" />
      <SkeletonBase className="h-4 w-16 ml-auto" />
      <SkeletonBase className="h-4 w-12" />
      <SkeletonBase className="h-5 w-20 rounded-full" />
    </div>
  )
}

export function SkeletonDashboard() {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-sm flex gap-4 flex-wrap">
        {[1, 2, 3, 4].map((i) => (
          <SkeletonBase key={i} className="h-9 w-36 rounded-lg" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SkeletonChart />
        <SkeletonChart />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <SkeletonChart />
        </div>
        <SkeletonChart />
      </div>
    </div>
  )
}
