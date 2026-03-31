'use client'

import { useQueryStates, parseAsStringLiteral } from 'nuqs'

const DATE_RANGES = ['7d', '30d', '90d', '365d'] as const
const REGIONS = ['All', 'NA', 'EMEA', 'APAC', 'LATAM'] as const
const SEGMENTS = ['All', 'Enterprise', 'Mid-Market', 'SMB'] as const
const FEATURES = ['All', 'Analytics Dashboard', 'API Integrations', 'Team Collaboration', 'Automated Reports', 'Data Export', 'Custom Alerts', 'Audit Logs', 'SSO & Permissions'] as const

const filterParsers = {
  dateRange: parseAsStringLiteral(DATE_RANGES).withDefault('365d'),
  region: parseAsStringLiteral(REGIONS).withDefault('All'),
  segment: parseAsStringLiteral(SEGMENTS).withDefault('All'),
  feature: parseAsStringLiteral(FEATURES).withDefault('All'),
}

interface FilterBarProps {
  initialValues?: Partial<{
    dateRange: string
    region: string
    segment: string
    feature: string
  }>
}

export default function FilterBar({ initialValues: _initialValues }: FilterBarProps) {
  const [filters, setFilters] = useQueryStates(filterParsers, {
    shallow: false,
  })

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-sm">
      <div className="flex flex-wrap gap-4 items-end">
        <div className="flex flex-col gap-1 min-w-[120px]">
          <label
            htmlFor="filter-dateRange"
            className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide"
          >
            Date Range
          </label>
          <select
            id="filter-dateRange"
            value={filters.dateRange}
            onChange={(e) =>
              setFilters({ dateRange: e.target.value as typeof DATE_RANGES[number] })
            }
            className="h-9 px-3 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="365d">Last 12 months</option>
          </select>
        </div>

        <div className="flex flex-col gap-1 min-w-[120px]">
          <label
            htmlFor="filter-region"
            className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide"
          >
            Region
          </label>
          <select
            id="filter-region"
            value={filters.region}
            onChange={(e) =>
              setFilters({ region: e.target.value as typeof REGIONS[number] })
            }
            className="h-9 px-3 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>{r === 'All' ? 'All Regions' : r}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1 min-w-[140px]">
          <label
            htmlFor="filter-segment"
            className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide"
          >
            Segment
          </label>
          <select
            id="filter-segment"
            value={filters.segment}
            onChange={(e) =>
              setFilters({ segment: e.target.value as typeof SEGMENTS[number] })
            }
            className="h-9 px-3 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {SEGMENTS.map((s) => (
              <option key={s} value={s}>{s === 'All' ? 'All Segments' : s}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1 min-w-[140px]">
          <label
            htmlFor="filter-feature"
            className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide"
          >
            Feature
          </label>
          <select
            id="filter-feature"
            value={filters.feature}
            onChange={(e) =>
              setFilters({ feature: e.target.value as typeof FEATURES[number] })
            }
            className="h-9 px-3 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {FEATURES.map((f) => (
              <option key={f} value={f}>{f === 'All' ? 'All Features' : f}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
