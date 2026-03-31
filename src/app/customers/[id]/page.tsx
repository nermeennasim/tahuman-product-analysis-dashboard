import Link from 'next/link'
import { notFound } from 'next/navigation'
import CustomerSummary from '@/components/customers/CustomerSummary'
import CustomerUsageChart from '@/components/customers/CustomerUsageChart'
import CustomerFeatures from '@/components/customers/CustomerFeatures'
import CustomerActivity from '@/components/customers/CustomerActivity'
import type { CustomerDetail } from '@/lib/types'

async function getCustomerData(id: string): Promise<CustomerDetail | null> {
  const { getCustomerDetail } = await import('@/lib/mock-data')
  const numId = parseInt(id, 10)
  if (isNaN(numId)) return null
  return getCustomerDetail(numId)
}

export default async function CustomerPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const customer = await getCustomerData(id)

  if (!customer) {
    notFound()
  }

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-5">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>
      </div>

      <div className="space-y-5">
        <CustomerSummary customer={customer} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <CustomerUsageChart data={customer.usageTrend} />
          <CustomerFeatures features={customer.topFeatures} />
        </div>

        <CustomerActivity events={customer.recentActivity} />
      </div>
    </main>
  )
}
