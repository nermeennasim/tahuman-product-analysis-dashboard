import { SkeletonChart } from '@/components/ui/Skeleton'

function SkeletonSummary() {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm animate-pulse">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="h-7 w-48 bg-zinc-200 dark:bg-zinc-700 rounded" />
          <div className="h-4 w-72 bg-zinc-200 dark:bg-zinc-700 rounded" />
          <div className="grid grid-cols-3 gap-4 mt-4">
            {[1, 2, 3].map((i) => (
              <div key={i}>
                <div className="h-3 w-16 bg-zinc-200 dark:bg-zinc-700 rounded mb-2" />
                <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-700 rounded" />
              </div>
            ))}
          </div>
        </div>
        <div className="w-16 h-16 rounded-full bg-zinc-200 dark:bg-zinc-700" />
      </div>
    </div>
  )
}

export default function CustomerLoading() {
  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-5 h-5 w-40 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
      <div className="space-y-5">
        <SkeletonSummary />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <SkeletonChart />
          <SkeletonChart />
        </div>
        <SkeletonChart />
      </div>
    </main>
  )
}
