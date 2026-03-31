import type { CustomerDetail } from '@/lib/types'

interface CustomerSummaryProps {
  customer: CustomerDetail
}

function HealthRing({ score }: { score: number }) {
  const color =
    score >= 75 ? 'text-emerald-500 border-emerald-500 dark:border-emerald-400' :
    score >= 50 ? 'text-amber-500 border-amber-500 dark:border-amber-400' :
    'text-red-500 border-red-500 dark:border-red-400'

  return (
    <div
      className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-lg ${color}`}
      aria-label={`Health score: ${score}`}
    >
      {score}
    </div>
  )
}

export default function CustomerSummary({ customer }: CustomerSummaryProps) {
  const joined = new Date(customer.joinedDate).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
            {customer.name}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 mb-4">
            <span>{customer.industry}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{customer.plan} Plan</span>
            <span aria-hidden="true">&middot;</span>
            <span>{customer.region}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{customer.segment}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wide mb-1">MRR</div>
              <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {customer.mrr > 0 ? `$${customer.mrr.toLocaleString()}` : 'Churned'}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wide mb-1">MAU</div>
              <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {customer.mau.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wide mb-1">Retention</div>
              <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {customer.retention}%
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wide mb-1">Status</div>
              <div className="text-base font-medium">
                {customer.status === 'Healthy' && (
                  <span className="text-emerald-600 dark:text-emerald-400">Healthy</span>
                )}
                {customer.status === 'At Risk' && (
                  <span className="text-amber-600 dark:text-amber-400">At Risk</span>
                )}
                {customer.status === 'Churned' && (
                  <span className="text-red-600 dark:text-red-400">Churned</span>
                )}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wide mb-1">Joined</div>
              <div className="text-sm text-zinc-700 dark:text-zinc-300">{joined}</div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <HealthRing score={customer.healthScore} />
          <span className="text-xs text-zinc-500">Health Score</span>
        </div>
      </div>
    </div>
  )
}
