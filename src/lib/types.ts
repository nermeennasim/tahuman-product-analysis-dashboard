export interface KPIData {
  mau: number
  dau: number
  retention: number
  conversion: number
  errorRate: number
  mauTrend: number
  dauTrend: number
  retentionTrend: number
  conversionTrend: number
  errorRateTrend: number
}

export type FeatureName =
  | 'All'
  | 'Analytics Dashboard'
  | 'API Integrations'
  | 'Team Collaboration'
  | 'Automated Reports'
  | 'Data Export'
  | 'Custom Alerts'
  | 'Audit Logs'
  | 'SSO & Permissions'

export interface FilterState {
  dateRange: '7d' | '30d' | '90d' | '365d'
  region: 'All' | 'NA' | 'EMEA' | 'APAC' | 'LATAM'
  segment: 'All' | 'Enterprise' | 'Mid-Market' | 'SMB'
  feature: FeatureName
}

export interface UsageTrendPoint {
  month: string
  mau: number
  dau: number
  comparison_mau: number
  comparison_dau: number
}

export interface FeatureAdoptionItem {
  feature: string
  adoption: number
  users: number
}

export type CustomerStatus = 'Healthy' | 'At Risk' | 'Churned'

export interface CustomerRow {
  id: number
  name: string
  region: 'NA' | 'EMEA' | 'APAC' | 'LATAM'
  segment: 'Enterprise' | 'Mid-Market' | 'SMB'
  mau: number
  retention: number
  status: CustomerStatus
  mrr: number
}

export interface PlatformBreakdownItem {
  platform: string
  percentage: number
  users: number
  color: string
}

export interface ActivityEvent {
  id: string
  timestamp: string
  type: 'login' | 'feature_use' | 'export' | 'invite' | 'upgrade' | 'support'
  description: string
}

export interface CustomerFeatureUsage {
  feature: string
  usage: number
}

export interface CustomerDetail extends CustomerRow {
  industry: string
  plan: string
  healthScore: number
  joinedDate: string
  usageTrend: UsageTrendPoint[]
  topFeatures: CustomerFeatureUsage[]
  recentActivity: ActivityEvent[]
}

export interface DashboardData {
  kpis: KPIData
  usageTrend: UsageTrendPoint[]
  featureAdoption: FeatureAdoptionItem[]
  customers: CustomerRow[]
  platformBreakdown: PlatformBreakdownItem[]
}
