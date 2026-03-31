interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
}

export default function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && (
        <div className="mb-4 text-zinc-400 dark:text-zinc-600">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-zinc-500 dark:text-zinc-500 max-w-sm">
          {description}
        </p>
      )}
    </div>
  )
}
