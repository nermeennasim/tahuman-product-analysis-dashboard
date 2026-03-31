import type { ActivityEvent } from '@/lib/types'

interface CustomerActivityProps {
  events: ActivityEvent[]
}

const EVENT_STYLES: Record<ActivityEvent['type'], { label: string; className: string }> = {
  login: { label: 'Login', className: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400' },
  feature_use: { label: 'Feature', className: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400' },
  export: { label: 'Export', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400' },
  invite: { label: 'Invite', className: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400' },
  upgrade: { label: 'Upgrade', className: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400' },
  support: { label: 'Support', className: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400' },
}

function formatTimestamp(ts: string): string {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function CustomerActivity({ events }: CustomerActivityProps) {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Recent Activity</h2>
      </div>
      <div className="overflow-x-auto">
        {events.length === 0 ? (
          <p className="px-5 py-8 text-sm text-zinc-500 text-center">No recent activity</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-zinc-800 text-left">
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">Time</th>
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">Type</th>
                <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">Description</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event, idx) => {
                const style = EVENT_STYLES[event.type]
                return (
                  <tr
                    key={event.id}
                    className={`border-b border-zinc-50 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors ${
                      idx === events.length - 1 ? 'border-none' : ''
                    }`}
                  >
                    <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                      {formatTimestamp(event.timestamp)}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${style.className}`}>
                        {style.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-zinc-700 dark:text-zinc-300">
                      {event.description}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
