import { Suspense } from 'react'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { SkeletonDashboard } from '@/components/ui/Skeleton'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>
}) {
  const params = await searchParams

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Product Analytics
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Monitor usage, retention, and feature adoption across your customer base.
        </p>
      </div>
      <Suspense fallback={<SkeletonDashboard />}>
        <DashboardShell initialParams={params} />
      </Suspense>
    </main>
  )
}
