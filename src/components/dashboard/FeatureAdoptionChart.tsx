'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { SkeletonChart } from '@/components/ui/Skeleton'
import type { FeatureAdoptionItem } from '@/lib/types'

interface FeatureAdoptionChartProps {
  data: FeatureAdoptionItem[]
  loading?: boolean
}

const COLORS = [
  '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b',
  '#ef4444', '#06b6d4', '#ec4899', '#84cc16',
]

function CustomTooltip({ active, payload }: {
  active?: boolean
  payload?: Array<{ payload: FeatureAdoptionItem }>
}) {
  if (!active || !payload?.length) return null
  const item = payload[0].payload
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg p-3 shadow-lg text-sm">
      <p className="font-semibold text-zinc-700 dark:text-zinc-300 mb-1">{item.feature}</p>
      <p className="text-blue-600 dark:text-blue-400">
        Adoption: <span className="font-medium">{item.adoption}%</span>
      </p>
      <p className="text-zinc-500">
        Users: <span className="font-medium">{item.users.toLocaleString()}</span>
      </p>
    </div>
  )
}

export default function FeatureAdoptionChart({ data, loading = false }: FeatureAdoptionChartProps) {
  if (loading) return <SkeletonChart />

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-4">
        Feature Adoption
      </h2>
      <div aria-label="Feature adoption horizontal bar chart" role="img">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 24, left: 8, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke="var(--color-zinc-200, #e4e4e7)"
              strokeOpacity={0.5}
            />
            <XAxis
              type="number"
              domain={[0, 100]}
              tick={{ fontSize: 11, fill: 'var(--color-zinc-500, #71717a)' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <YAxis
              type="category"
              dataKey="feature"
              tick={{ fontSize: 11, fill: 'var(--color-zinc-500, #71717a)' }}
              tickLine={false}
              axisLine={false}
              width={70}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="adoption" radius={[0, 4, 4, 0]} maxBarSize={24}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
