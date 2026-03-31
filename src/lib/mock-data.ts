import type {
  KPIData,
  UsageTrendPoint,
  FeatureAdoptionItem,
  CustomerRow,
  PlatformBreakdownItem,
  CustomerDetail,
  DashboardData,
  FilterState,
  FeatureName,
} from './types'

const MONTHS = [
  'Apr 2024', 'May 2024', 'Jun 2024', 'Jul 2024', 'Aug 2024', 'Sep 2024',
  'Oct 2024', 'Nov 2024', 'Dec 2024', 'Jan 2025', 'Feb 2025', 'Mar 2025',
]

const BASE_MAU = [18200, 18900, 19400, 20100, 20800, 21300, 21900, 22700, 23200, 23800, 24300, 24831]
const BASE_DAU = [2400, 2520, 2580, 2650, 2710, 2790, 2850, 2950, 3050, 3110, 3180, 3247]

const REGION_SCALE: Record<string, number> = {
  All: 1.00, NA: 0.48, EMEA: 0.28, APAC: 0.37, LATAM: 0.03,
}

const SEGMENT_SCALE: Record<string, number> = {
  All: 1.00, Enterprise: 0.76, 'Mid-Market': 0.19, SMB: 0.05,
}

function getUsageTrend(dateRange: string, scale: number): UsageTrendPoint[] {
  const count = dateRange === '7d' ? 3 : dateRange === '30d' ? 4 : dateRange === '90d' ? 6 : 12
  const slice = MONTHS.slice(-count)
  return slice.map((month, i) => {
    const idx = MONTHS.length - count + i
    const mau = Math.round(BASE_MAU[idx] * scale)
    const dau = Math.round(BASE_DAU[idx] * scale)
    return {
      month,
      mau,
      dau,
      comparison_mau: Math.round(mau * 0.88),
      comparison_dau: Math.round(dau * 0.87),
    }
  })
}

export const FEATURE_NAMES: FeatureName[] = [
  'Analytics Dashboard',
  'API Integrations',
  'Team Collaboration',
  'Automated Reports',
  'Data Export',
  'Custom Alerts',
  'Audit Logs',
  'SSO & Permissions',
]

const ALL_FEATURES: FeatureAdoptionItem[] = [
  { feature: 'Analytics Dashboard', adoption: 87, users: 21603 },
  { feature: 'API Integrations',    adoption: 72, users: 17878 },
  { feature: 'Team Collaboration',  adoption: 65, users: 16140 },
  { feature: 'Automated Reports',   adoption: 54, users: 13408 },
  { feature: 'Data Export',         adoption: 43, users: 10677 },
  { feature: 'Custom Alerts',       adoption: 38, users: 9435  },
  { feature: 'Audit Logs',          adoption: 29, users: 7201  },
  { feature: 'SSO & Permissions',   adoption: 18, users: 4469  },
]

const REGION_FEATURES: Record<string, FeatureAdoptionItem[]> = {
  NA: [
    { feature: 'Analytics Dashboard', adoption: 91, users: 10982 },
    { feature: 'Automated Reports',   adoption: 78, users: 9422  },
    { feature: 'Team Collaboration',  adoption: 69, users: 8340  },
    { feature: 'Data Export',         adoption: 55, users: 6651  },
    { feature: 'API Integrations',    adoption: 48, users: 5808  },
    { feature: 'Custom Alerts',       adoption: 41, users: 4961  },
    { feature: 'Audit Logs',          adoption: 27, users: 3267  },
    { feature: 'SSO & Permissions',   adoption: 14, users: 1693  },
  ],
  EMEA: [
    { feature: 'SSO & Permissions',   adoption: 82, users: 5743  },
    { feature: 'Analytics Dashboard', adoption: 79, users: 5533  },
    { feature: 'Audit Logs',          adoption: 71, users: 4977  },
    { feature: 'Team Collaboration',  adoption: 63, users: 4413  },
    { feature: 'API Integrations',    adoption: 58, users: 4063  },
    { feature: 'Automated Reports',   adoption: 44, users: 3083  },
    { feature: 'Custom Alerts',       adoption: 32, users: 2243  },
    { feature: 'Data Export',         adoption: 21, users: 1471  },
  ],
  APAC: [
    { feature: 'API Integrations',    adoption: 88, users: 8102  },
    { feature: 'Analytics Dashboard', adoption: 74, users: 6808  },
    { feature: 'Data Export',         adoption: 67, users: 6161  },
    { feature: 'Custom Alerts',       adoption: 52, users: 4784  },
    { feature: 'Automated Reports',   adoption: 41, users: 3773  },
    { feature: 'Team Collaboration',  adoption: 35, users: 3221  },
    { feature: 'Audit Logs',          adoption: 22, users: 2024  },
    { feature: 'SSO & Permissions',   adoption: 14, users: 1288  },
  ],
  LATAM: [
    { feature: 'Analytics Dashboard', adoption: 55, users: 405   },
    { feature: 'Data Export',         adoption: 38, users: 280   },
    { feature: 'Team Collaboration',  adoption: 29, users: 214   },
    { feature: 'API Integrations',    adoption: 22, users: 162   },
    { feature: 'Custom Alerts',       adoption: 15, users: 110   },
    { feature: 'Automated Reports',   adoption: 12, users: 88    },
    { feature: 'Audit Logs',          adoption: 8,  users: 59    },
    { feature: 'SSO & Permissions',   adoption: 4,  users: 29    },
  ],
}

const SEGMENT_FEATURES: Record<string, FeatureAdoptionItem[]> = {
  Enterprise: [
    { feature: 'SSO & Permissions',   adoption: 94, users: 17826 },
    { feature: 'Audit Logs',          adoption: 88, users: 16682 },
    { feature: 'Analytics Dashboard', adoption: 85, users: 16108 },
    { feature: 'API Integrations',    adoption: 81, users: 15348 },
    { feature: 'Automated Reports',   adoption: 72, users: 13643 },
    { feature: 'Team Collaboration',  adoption: 65, users: 12314 },
    { feature: 'Custom Alerts',       adoption: 54, users: 10232 },
    { feature: 'Data Export',         adoption: 47, users: 8907  },
  ],
  'Mid-Market': [
    { feature: 'Analytics Dashboard', adoption: 88, users: 4150  },
    { feature: 'Team Collaboration',  adoption: 74, users: 3489  },
    { feature: 'Automated Reports',   adoption: 61, users: 2876  },
    { feature: 'Data Export',         adoption: 55, users: 2594  },
    { feature: 'API Integrations',    adoption: 49, users: 2310  },
    { feature: 'Custom Alerts',       adoption: 38, users: 1791  },
    { feature: 'Audit Logs',          adoption: 22, users: 1037  },
    { feature: 'SSO & Permissions',   adoption: 15, users: 707   },
  ],
  SMB: [
    { feature: 'Analytics Dashboard', adoption: 79, users: 561   },
    { feature: 'Data Export',         adoption: 64, users: 454   },
    { feature: 'Custom Alerts',       adoption: 51, users: 362   },
    { feature: 'Team Collaboration',  adoption: 42, users: 298   },
    { feature: 'Automated Reports',   adoption: 33, users: 234   },
    { feature: 'API Integrations',    adoption: 21, users: 149   },
    { feature: 'Audit Logs',          adoption: 9,  users: 64    },
    { feature: 'SSO & Permissions',   adoption: 4,  users: 28    },
  ],
}

const ALL_CUSTOMERS: CustomerRow[] = [
  { id: 1,  name: 'Meridian Health Systems', region: 'NA',    segment: 'Enterprise',  mau: 5200, retention: 94, status: 'Healthy',  mrr: 18000 },
  { id: 2,  name: 'Vantage Capital Group',   region: 'NA',    segment: 'Enterprise',  mau: 4200, retention: 91, status: 'Healthy',  mrr: 12500 },
  { id: 3,  name: 'Novatek Solutions',       region: 'EMEA',  segment: 'Enterprise',  mau: 3800, retention: 88, status: 'Healthy',  mrr: 11200 },
  { id: 4,  name: 'Apex Dynamics',           region: 'APAC',  segment: 'Enterprise',  mau: 3100, retention: 52, status: 'At Risk',  mrr: 9600  },
  { id: 5,  name: 'Orion Logistics',         region: 'APAC',  segment: 'Enterprise',  mau: 2800, retention: 83, status: 'Healthy',  mrr: 8400  },
  { id: 6,  name: 'BlueSky Retail Co.',      region: 'NA',    segment: 'Mid-Market',  mau: 1950, retention: 74, status: 'Healthy',  mrr: 4800  },
  { id: 7,  name: 'Crestline Media',         region: 'NA',    segment: 'Mid-Market',  mau: 1600, retention: 61, status: 'At Risk',  mrr: 3900  },
  { id: 8,  name: 'Falkon Technologies',     region: 'EMEA',  segment: 'Mid-Market',  mau: 1200, retention: 43, status: 'At Risk',  mrr: 2700  },
  { id: 9,  name: 'Sprout Analytics',        region: 'NA',    segment: 'SMB',         mau: 420,  retention: 78, status: 'Healthy',  mrr: 890   },
  { id: 10, name: 'Ironveil Security',       region: 'LATAM', segment: 'SMB',         mau: 290,  retention: 22, status: 'Churned', mrr: 0     },
]

const PLATFORM_BREAKDOWN: PlatformBreakdownItem[] = [
  { platform: 'Web',            percentage: 58, users: 14402, color: '#3b82f6' },
  { platform: 'Mobile iOS',     percentage: 24, users: 5959,  color: '#8b5cf6' },
  { platform: 'Mobile Android', percentage: 14, users: 3476,  color: '#10b981' },
  { platform: 'Desktop App',    percentage: 4,  users: 993,   color: '#f59e0b' },
]

// Per-customer feature usage — fully deterministic
const CUSTOMER_FEATURE_USAGE: Record<number, Array<{ feature: string; usage: number }>> = {
  1:  [{ feature: 'Analytics Dashboard', usage: 96 }, { feature: 'Automated Reports',  usage: 84 }, { feature: 'API Integrations',   usage: 79 }, { feature: 'Team Collaboration', usage: 67 }, { feature: 'Data Export',         usage: 51 }],
  2:  [{ feature: 'Analytics Dashboard', usage: 91 }, { feature: 'SSO & Permissions',  usage: 88 }, { feature: 'Audit Logs',          usage: 75 }, { feature: 'API Integrations',   usage: 70 }, { feature: 'Custom Alerts',       usage: 58 }],
  3:  [{ feature: 'Team Collaboration',  usage: 93 }, { feature: 'Analytics Dashboard', usage: 82 }, { feature: 'Automated Reports',  usage: 71 }, { feature: 'Data Export',         usage: 65 }, { feature: 'Custom Alerts',       usage: 44 }],
  4:  [{ feature: 'API Integrations',    usage: 80 }, { feature: 'Analytics Dashboard', usage: 68 }, { feature: 'Data Export',        usage: 55 }, { feature: 'Audit Logs',          usage: 40 }, { feature: 'Team Collaboration',  usage: 29 }],
  5:  [{ feature: 'Analytics Dashboard', usage: 89 }, { feature: 'API Integrations',   usage: 85 }, { feature: 'SSO & Permissions',  usage: 80 }, { feature: 'Audit Logs',          usage: 72 }, { feature: 'Automated Reports',   usage: 60 }],
  6:  [{ feature: 'Analytics Dashboard', usage: 77 }, { feature: 'Team Collaboration', usage: 69 }, { feature: 'Data Export',         usage: 55 }, { feature: 'Custom Alerts',       usage: 42 }, { feature: 'Automated Reports',   usage: 33 }],
  7:  [{ feature: 'Analytics Dashboard', usage: 60 }, { feature: 'API Integrations',   usage: 48 }, { feature: 'Data Export',         usage: 40 }, { feature: 'Custom Alerts',       usage: 28 }, { feature: 'Team Collaboration',  usage: 20 }],
  8:  [{ feature: 'Team Collaboration',  usage: 55 }, { feature: 'Analytics Dashboard', usage: 44 }, { feature: 'Data Export',        usage: 38 }, { feature: 'Automated Reports',   usage: 27 }, { feature: 'Custom Alerts',       usage: 18 }],
  9:  [{ feature: 'Analytics Dashboard', usage: 82 }, { feature: 'Data Export',        usage: 70 }, { feature: 'Custom Alerts',       usage: 58 }, { feature: 'Team Collaboration',  usage: 45 }, { feature: 'Automated Reports',   usage: 30 }],
  10: [{ feature: 'Analytics Dashboard', usage: 22 }, { feature: 'API Integrations',   usage: 15 }, { feature: 'Data Export',         usage: 10 }, { feature: 'Team Collaboration',  usage: 8  }, { feature: 'Custom Alerts',       usage: 5  }],
}

// Per-customer trends — deterministic growth curves
const CUSTOMER_TRENDS: Record<number, UsageTrendPoint[]> = {}
const GROWTH_RATES = [0.70, 0.74, 0.78, 0.83, 0.88, 1.00]
ALL_CUSTOMERS.forEach((c) => {
  const dauRatio = c.mau >= 3000 ? 0.14 : c.mau >= 1000 ? 0.12 : 0.10
  CUSTOMER_TRENDS[c.id] = MONTHS.slice(-6).map((month, i) => {
    const mau = Math.round(c.mau * GROWTH_RATES[i])
    const prev = Math.round(mau * 0.87)
    return {
      month,
      mau,
      dau: Math.round(mau * dauRatio),
      comparison_mau: prev,
      comparison_dau: Math.round(prev * (dauRatio - 0.02)),
    }
  })
})

const CUSTOMER_ACTIVITIES: Record<number, Array<{ timestamp: string; type: 'login' | 'feature_use' | 'export' | 'invite' | 'upgrade' | 'support'; description: string }>> = {
  1: [
    { timestamp: '2025-03-29T08:11:00Z', type: 'feature_use', description: 'Ran automated weekly report for Q1 pipeline' },
    { timestamp: '2025-03-28T14:42:00Z', type: 'invite',      description: 'Invited 5 users from the data science team' },
    { timestamp: '2025-03-27T10:05:00Z', type: 'export',      description: 'Exported patient engagement CSV (14k rows)' },
    { timestamp: '2025-03-26T16:30:00Z', type: 'login',       description: 'Admin login from Chicago, IL' },
    { timestamp: '2025-03-25T09:20:00Z', type: 'upgrade',     description: 'Upgraded to Enterprise Plus tier' },
    { timestamp: '2025-03-24T11:55:00Z', type: 'feature_use', description: 'Configured custom alert thresholds for ICU metrics' },
  ],
  2: [
    { timestamp: '2025-03-29T07:58:00Z', type: 'feature_use', description: 'Reviewed SSO audit log for Q1 compliance report' },
    { timestamp: '2025-03-28T13:15:00Z', type: 'export',      description: 'Exported portfolio performance data (XLSX)' },
    { timestamp: '2025-03-27T09:44:00Z', type: 'login',       description: 'Admin login from New York, NY' },
    { timestamp: '2025-03-26T15:00:00Z', type: 'feature_use', description: 'Built dashboard for real-time FX exposure' },
    { timestamp: '2025-03-25T10:30:00Z', type: 'invite',      description: 'Added 2 analysts to the Risk Analytics workspace' },
    { timestamp: '2025-03-24T08:45:00Z', type: 'support',     description: 'Opened ticket: SAML attribute mapping issue' },
  ],
  3: [
    { timestamp: '2025-03-29T09:00:00Z', type: 'feature_use', description: 'Published automated NPS report to Slack' },
    { timestamp: '2025-03-28T11:30:00Z', type: 'invite',      description: 'Invited the Berlin engineering team (8 members)' },
    { timestamp: '2025-03-27T14:00:00Z', type: 'feature_use', description: 'Enabled Team Collaboration for product squad' },
    { timestamp: '2025-03-26T10:15:00Z', type: 'export',      description: 'Exported EMEA usage breakdown (PDF)' },
    { timestamp: '2025-03-25T16:00:00Z', type: 'login',       description: 'Login from Frankfurt, DE' },
    { timestamp: '2025-03-24T09:30:00Z', type: 'feature_use', description: 'Created custom alert for API latency spike' },
  ],
  4: [
    { timestamp: '2025-03-29T06:45:00Z', type: 'login',       description: 'Login from Singapore' },
    { timestamp: '2025-03-28T08:20:00Z', type: 'feature_use', description: 'Tested new API webhook for order events' },
    { timestamp: '2025-03-26T14:30:00Z', type: 'support',     description: 'Ticket escalated: dashboard load >10s on mobile' },
    { timestamp: '2025-03-24T10:00:00Z', type: 'export',      description: 'Exported fulfillment KPIs (CSV)' },
    { timestamp: '2025-03-22T11:00:00Z', type: 'support',     description: 'Followed up on onboarding call — needs CSM review' },
    { timestamp: '2025-03-20T09:30:00Z', type: 'login',       description: 'Login from Tokyo, JP' },
  ],
  5: [
    { timestamp: '2025-03-29T08:00:00Z', type: 'feature_use', description: 'Reviewed real-time shipment analytics board' },
    { timestamp: '2025-03-28T12:00:00Z', type: 'upgrade',     description: 'Added 3 additional API seats' },
    { timestamp: '2025-03-27T15:30:00Z', type: 'feature_use', description: 'Configured SSO for 3rd-party WMS integration' },
    { timestamp: '2025-03-26T09:00:00Z', type: 'export',      description: 'Exported on-time delivery trends (12 months)' },
    { timestamp: '2025-03-25T14:00:00Z', type: 'invite',      description: 'Onboarded the Hong Kong operations team' },
    { timestamp: '2025-03-24T10:45:00Z', type: 'feature_use', description: 'Enabled audit logging for driver performance data' },
  ],
  6: [
    { timestamp: '2025-03-29T10:00:00Z', type: 'feature_use', description: 'Viewed seasonal conversion funnel dashboard' },
    { timestamp: '2025-03-28T15:00:00Z', type: 'invite',      description: 'Invited merchandising manager to workspace' },
    { timestamp: '2025-03-27T11:30:00Z', type: 'export',      description: 'Exported product category report (weekly)' },
    { timestamp: '2025-03-25T09:15:00Z', type: 'login',       description: 'Login from Austin, TX' },
    { timestamp: '2025-03-23T14:00:00Z', type: 'support',     description: 'Ticket: cohort filter not saving state' },
    { timestamp: '2025-03-21T10:00:00Z', type: 'feature_use', description: 'Set up low-inventory custom alert' },
  ],
  7: [
    { timestamp: '2025-03-28T09:30:00Z', type: 'login',       description: 'Login from Los Angeles, CA' },
    { timestamp: '2025-03-26T13:00:00Z', type: 'feature_use', description: 'Checked video ad campaign performance metrics' },
    { timestamp: '2025-03-24T10:00:00Z', type: 'support',     description: 'Ticket: API rate limit errors in nightly sync job' },
    { timestamp: '2025-03-22T11:00:00Z', type: 'export',      description: 'Exported audience reach data (CSV)' },
    { timestamp: '2025-03-20T09:00:00Z', type: 'support',     description: 'Escalated: missing impressions data for March' },
    { timestamp: '2025-03-18T14:30:00Z', type: 'login',       description: 'Login from New York, NY' },
  ],
  8: [
    { timestamp: '2025-03-27T10:00:00Z', type: 'feature_use', description: 'Viewed team collaboration workspace activity' },
    { timestamp: '2025-03-25T14:00:00Z', type: 'support',     description: 'Ticket: unable to export to Google Sheets' },
    { timestamp: '2025-03-23T09:00:00Z', type: 'login',       description: 'Login from Amsterdam, NL' },
    { timestamp: '2025-03-21T11:00:00Z', type: 'export',      description: 'Exported sprint velocity report' },
    { timestamp: '2025-03-19T15:00:00Z', type: 'support',     description: 'Requested downgrade to Growth tier' },
    { timestamp: '2025-03-17T10:00:00Z', type: 'feature_use', description: 'Ran automated sprint summary report' },
  ],
  9: [
    { timestamp: '2025-03-29T11:00:00Z', type: 'feature_use', description: 'Set up weekly email digest for key metrics' },
    { timestamp: '2025-03-28T09:00:00Z', type: 'export',      description: 'Exported 30-day retention chart (PNG)' },
    { timestamp: '2025-03-27T14:00:00Z', type: 'login',       description: 'Login from Seattle, WA' },
    { timestamp: '2025-03-26T10:00:00Z', type: 'invite',      description: 'Invited co-founder to analytics workspace' },
    { timestamp: '2025-03-25T15:30:00Z', type: 'feature_use', description: 'Configured funnel drop-off alert' },
    { timestamp: '2025-03-24T08:30:00Z', type: 'upgrade',     description: 'Upgraded from free trial to Starter plan' },
  ],
  10: [
    { timestamp: '2025-03-10T08:00:00Z', type: 'login',       description: 'Last login from São Paulo, BR' },
    { timestamp: '2025-03-05T14:00:00Z', type: 'support',     description: 'Ticket: billing dispute — no response in 5 days' },
    { timestamp: '2025-02-28T10:00:00Z', type: 'feature_use', description: 'Viewed threat intelligence analytics board' },
    { timestamp: '2025-02-20T09:00:00Z', type: 'export',      description: 'Exported vulnerability scan summary report' },
    { timestamp: '2025-02-10T11:00:00Z', type: 'support',     description: 'Requested cancellation — budget constraints cited' },
    { timestamp: '2025-01-30T15:00:00Z', type: 'login',       description: 'Login from Buenos Aires, AR' },
  ],
}

const CUSTOMER_META: Record<number, { industry: string; plan: string; healthScore: number; joinedDate: string }> = {
  1:  { industry: 'HealthTech',    plan: 'Enterprise Plus', healthScore: 95, joinedDate: '2022-03-15' },
  2:  { industry: 'FinTech',       plan: 'Enterprise',      healthScore: 88, joinedDate: '2022-07-01' },
  3:  { industry: 'SaaS',          plan: 'Enterprise',      healthScore: 84, joinedDate: '2023-01-20' },
  4:  { industry: 'Logistics',     plan: 'Enterprise',      healthScore: 48, joinedDate: '2023-05-10' },
  5:  { industry: 'Logistics',     plan: 'Enterprise',      healthScore: 81, joinedDate: '2022-11-08' },
  6:  { industry: 'E-commerce',    plan: 'Growth',          healthScore: 72, joinedDate: '2023-02-14' },
  7:  { industry: 'Media & Adtech',plan: 'Growth',          healthScore: 52, joinedDate: '2023-08-01' },
  8:  { industry: 'SaaS',          plan: 'Growth',          healthScore: 38, joinedDate: '2023-09-20' },
  9:  { industry: 'SaaS',          plan: 'Starter',         healthScore: 76, joinedDate: '2024-01-05' },
  10: { industry: 'Cybersecurity', plan: 'Starter',         healthScore: 12, joinedDate: '2024-03-01' },
}

const CUSTOMER_DETAILS: Record<number, CustomerDetail> = {}

ALL_CUSTOMERS.forEach((c) => {
  const meta = CUSTOMER_META[c.id]
  const activities = CUSTOMER_ACTIVITIES[c.id]
  CUSTOMER_DETAILS[c.id] = {
    ...c,
    ...meta,
    usageTrend: CUSTOMER_TRENDS[c.id],
    topFeatures: CUSTOMER_FEATURE_USAGE[c.id],
    recentActivity: activities.map((a, i) => ({ ...a, id: `${c.id}-${i + 1}` })),
  }
})

function applyFilters(customers: CustomerRow[], region: string, segment: string): CustomerRow[] {
  return customers.filter((c) => {
    if (region !== 'All' && c.region !== region) return false
    if (segment !== 'All' && c.segment !== segment) return false
    return true
  })
}

function applyFeatureFilter(features: FeatureAdoptionItem[], feature: string): FeatureAdoptionItem[] {
  if (feature === 'All') return features
  return features.filter((f) => f.feature === feature)
}

function computeKPIs(customers: CustomerRow[], scale: number): KPIData {
  if (customers.length === 0) {
    return { mau: 0, dau: 0, retention: 0, conversion: 0, errorRate: 0, mauTrend: 0, dauTrend: 0, retentionTrend: 0, conversionTrend: 0, errorRateTrend: 0 }
  }
  const avgRetention = parseFloat((customers.reduce((s, c) => s + c.retention, 0) / customers.length).toFixed(1))
  const retentionTrend = avgRetention >= 80 ? 1.4 : avgRetention >= 65 ? -0.8 : -3.1
  const conversion = parseFloat((8.2 + scale * 4.5).toFixed(1))
  const errorRate = parseFloat((0.4 + (1 - scale) * 0.8).toFixed(2))
  return {
    mau: Math.round(24831 * scale),
    dau: Math.round(3247 * scale),
    retention: avgRetention,
    conversion,
    errorRate,
    mauTrend: parseFloat((2.1 + scale * 2.1).toFixed(1)),
    dauTrend: parseFloat((1.0 + scale * 1.1).toFixed(1)),
    retentionTrend,
    conversionTrend: parseFloat((0.3 + scale * 0.5).toFixed(1)),
    errorRateTrend: parseFloat((-0.1 - scale * 0.1).toFixed(2)),
  }
}

export function getDashboardData(filters: Partial<FilterState> = {}): DashboardData {
  const region    = filters.region    ?? 'All'
  const segment   = filters.segment   ?? 'All'
  const feature   = filters.feature   ?? 'All'
  const dateRange = filters.dateRange ?? '365d'

  const customers = applyFilters(ALL_CUSTOMERS, region, segment)

  const regionScale  = REGION_SCALE[region]   ?? 1
  const segmentScale = SEGMENT_SCALE[segment] ?? 1
  const scale = region === 'All' && segment === 'All'
    ? 1
    : region !== 'All' && segment !== 'All'
    ? Math.min(regionScale, segmentScale)
    : region !== 'All'
    ? regionScale
    : segmentScale

  const baseFeatures = region !== 'All'
    ? REGION_FEATURES[region] ?? ALL_FEATURES
    : segment !== 'All'
    ? SEGMENT_FEATURES[segment] ?? ALL_FEATURES
    : ALL_FEATURES

  const featureAdoption = applyFeatureFilter(baseFeatures, feature)

  return {
    kpis: computeKPIs(customers, scale),
    usageTrend: getUsageTrend(dateRange, scale),
    featureAdoption,
    customers,
    platformBreakdown: PLATFORM_BREAKDOWN,
  }
}

export function getCustomerDetail(id: number): CustomerDetail | null {
  return CUSTOMER_DETAILS[id] ?? null
}

export { ALL_CUSTOMERS, CUSTOMER_DETAILS }
