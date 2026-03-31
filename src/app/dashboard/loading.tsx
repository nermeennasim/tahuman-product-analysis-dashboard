import { SkeletonDashboard } from '@/components/ui/Skeleton'

export default function DashboardLoading() {
  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <div className="h-8 w-48 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse mb-2" />
        <div className="h-4 w-96 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
      </div>
      <SkeletonDashboard />
    </main>
  )
}
