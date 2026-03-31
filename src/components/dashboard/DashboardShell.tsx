'use client'

import { useEffect, useState, useCallback } from 'react'
import { useQueryStates, parseAsStringLiteral } from 'nuqs'
import FilterBar from './FilterBar'
import KPICard from './KPICard'
import UsageTrendChart from './UsageTrendChart'
import FeatureAdoptionChart from './FeatureAdoptionChart'
import CustomerTable from './CustomerTable'
import PlatformBreakdown from './PlatformBreakdown'
import ErrorState from '@/components/ui/ErrorState'
import { SkeletonDashboard } from '@/components/ui/Skeleton'
import type { DashboardData } from '@/lib/types'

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

interface DashboardShellProps {
  initialParams: Record<string, string>
}

function UsersIcon() {
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

function DayIcon() {
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
    </svg>
  )
}

function RetentionIcon() {
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  )
}

function ConversionIcon() {
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  )
}

function ErrorRateIcon() {
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
  )
}

export default function DashboardShell({ initialParams: _initialParams }: DashboardShellProps) {
  const [filters] = useQueryStates(filterParsers)
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({
        dateRange: filters.dateRange,
        region: filters.region,
        segment: filters.segment,
        feature: filters.feature,
      })
      const res = await fetch(`/api/dashboard?${params.toString()}`)
      if (!res.ok) throw new Error(`API error: ${res.status}`)
      const json = await res.json()
      setData(json)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }, [filters.dateRange, filters.region, filters.segment, filters.feature])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (loading && !data) return <SkeletonDashboard />

  if (error) {
    return (
      <div className="space-y-6">
        <FilterBar />
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm">
          <ErrorState
            title="Failed to load dashboard data"
            message={error}
            onRetry={fetchData}
          />
        </div>
      </div>
    )
  }

  const kpis = data?.kpis
  const isLoading = loading

  return (
    <div className="space-y-6">
      <FilterBar />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Monthly Active Users"
          value={kpis ? kpis.mau.toLocaleString() : '—'}
          trend={kpis?.mauTrend ?? 0}
          icon={<UsersIcon />}
          loading={isLoading}
        />
        <KPICard
          title="Daily Active Users"
          value={kpis ? kpis.dau.toLocaleString() : '—'}
          trend={kpis?.dauTrend ?? 0}
          icon={<DayIcon />}
          loading={isLoading}
        />
        <KPICard
          title="Retention Rate"
          value={kpis ? kpis.retention : '—'}
          trend={kpis?.retentionTrend ?? 0}
          icon={<RetentionIcon />}
          suffix="%"
          loading={isLoading}
        />
        <KPICard
          title="Conversion Rate"
          value={kpis ? kpis.conversion : '—'}
          trend={kpis?.conversionTrend ?? 0}
          icon={<ConversionIcon />}
          suffix="%"
          loading={isLoading}
        />
        <KPICard
          title="Error Rate"
          value={kpis ? kpis.errorRate : '—'}
          trend={kpis?.errorRateTrend ?? 0}
          icon={<ErrorRateIcon />}
          suffix="%"
          loading={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <UsageTrendChart data={data?.usageTrend ?? []} loading={isLoading} />
        <FeatureAdoptionChart data={data?.featureAdoption ?? []} loading={isLoading} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <CustomerTable customers={data?.customers ?? []} loading={isLoading} />
        </div>
        <PlatformBreakdown data={data?.platformBreakdown ?? []} loading={isLoading} />
      </div>
    </div>
  )
}
