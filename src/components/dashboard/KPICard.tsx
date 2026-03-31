'use client'

import { SkeletonCard } from '@/components/ui/Skeleton'

interface KPICardProps {
  title: string
  value: string | number
  trend: number
  icon: React.ReactNode
  suffix?: string
  loading?: boolean
}

function TrendIndicator({ trend }: { trend: number }) {
  const isPositive = trend > 0
  const isNeutral = trend === 0
  const color = isNeutral
    ? 'text-zinc-500'
    : isPositive
    ? 'text-emerald-600 dark:text-emerald-400'
    : 'text-red-600 dark:text-red-400'

  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${color}`} aria-label={isNeutral ? 'No change' : `${isPositive ? 'Up' : 'Down'} ${Math.abs(trend)}%`}>
      {!isNeutral && (
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="currentColor"
          aria-hidden="true"
          style={{ transform: isPositive ? 'none' : 'rotate(180deg)' }}
        >
          <path d="M6 2l4 6H2l4-6z" />
        </svg>
      )}
      <span aria-hidden="true">{isNeutral ? '—' : `${Math.abs(trend)}%`}</span>
    </span>
  )
}

export default function KPICard({
  title,
  value,
  trend,
  icon,
  suffix,
  loading = false,
}: KPICardProps) {
  if (loading) return <SkeletonCard />

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 bg-blue-50 dark:bg-blue-950 rounded-lg text-blue-600 dark:text-blue-400">
          {icon}
        </div>
        <TrendIndicator trend={trend} />
      </div>
      <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-0.5">
        {value}
        {suffix && (
          <span className="text-base font-normal text-zinc-500 ml-0.5">{suffix}</span>
        )}
      </div>
      <div className="text-sm text-zinc-500 dark:text-zinc-400">{title}</div>
    </div>
  )
}
