'use client'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { SkeletonChart } from '@/components/ui/Skeleton'
import type { PlatformBreakdownItem } from '@/lib/types'

interface PlatformBreakdownProps {
  data: PlatformBreakdownItem[]
  loading?: boolean
}

function CustomTooltip({ active, payload }: {
  active?: boolean
  payload?: Array<{ payload: PlatformBreakdownItem }>
}) {
  if (!active || !payload?.length) return null
  const item = payload[0].payload
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg p-3 shadow-lg text-sm">
      <p className="font-semibold text-zinc-700 dark:text-zinc-300 mb-1">{item.platform}</p>
      <p style={{ color: item.color }}>
        {item.percentage}% &mdash; {item.users.toLocaleString()} users
      </p>
    </div>
  )
}

export default function PlatformBreakdown({ data, loading = false }: PlatformBreakdownProps) {
  if (loading) return <SkeletonChart />

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-4">
        Platform Breakdown
      </h2>
      <div aria-label="Platform breakdown donut chart" role="img">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              dataKey="percentage"
              nameKey="platform"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 space-y-2">
        {data.map((item) => (
          <div key={item.platform} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="text-zinc-600 dark:text-zinc-400">{item.platform}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.percentage}%</span>
              <span className="text-zinc-400 text-xs">{item.users.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
