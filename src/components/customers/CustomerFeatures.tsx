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
import type { CustomerFeatureUsage } from '@/lib/types'

interface CustomerFeaturesProps {
  features: CustomerFeatureUsage[]
}

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444']

export default function CustomerFeatures({ features }: CustomerFeaturesProps) {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-4">
        Top Feature Usage
      </h2>
      <div aria-label="Customer feature usage chart" role="img">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart
            data={features}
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
            <Tooltip
              formatter={(value) => [`${value}%`, 'Usage']}
              contentStyle={{
                background: 'var(--color-zinc-900, #18181b)',
                border: '1px solid var(--color-zinc-700, #3f3f46)',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="usage" radius={[0, 4, 4, 0]} maxBarSize={20}>
              {features.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
