'use client'

import Link from 'next/link'
import { SkeletonTableRow } from '@/components/ui/Skeleton'
import EmptyState from '@/components/ui/EmptyState'
import type { CustomerRow, CustomerStatus } from '@/lib/types'

interface CustomerTableProps {
  customers: CustomerRow[]
  loading?: boolean
}

function StatusBadge({ status }: { status: CustomerStatus }) {
  const styles: Record<CustomerStatus, string> = {
    Healthy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
    'At Risk': 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
    Churned: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
  }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  )
}

export default function CustomerTable({ customers, loading = false }: CustomerTableProps) {
  const sorted = loading ? [] : [...customers].sort((a, b) => b.mau - a.mau)

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          Top Customers
        </h2>
      </div>
      <div className="overflow-x-auto">
        {loading ? (
          <div>
            {[1, 2, 3, 4, 5].map((i) => (
              <SkeletonTableRow key={i} />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <EmptyState
            title="No customers found"
            description="Try adjusting your filters to see customer data."
          />
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-zinc-800 text-left">
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">Name</th>
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">Region</th>
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">Segment</th>
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide text-right">MAU</th>
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide text-right">Retention</th>
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((customer, idx) => (
                <tr
                  key={customer.id}
                  className={`border-b border-zinc-50 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors ${
                    idx === sorted.length - 1 ? 'border-none' : ''
                  }`}
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/customers/${customer.id}`}
                      className="font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {customer.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{customer.region}</td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{customer.segment}</td>
                  <td className="px-4 py-3 text-right font-medium text-zinc-900 dark:text-zinc-100">
                    {customer.mau.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-zinc-600 dark:text-zinc-400">
                    {customer.retention}%
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={customer.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
