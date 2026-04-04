import { SearchX } from 'lucide-react'

export function EmptyState({ title = 'No incidents found', description = 'Try adjusting your filters.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-full bg-[var(--badge-bg)] flex items-center justify-center mb-4">
        <SearchX className="w-7 h-7 text-[var(--text-secondary)]" />
      </div>
      <p className="font-semibold text-[var(--text-primary)] mb-1">{title}</p>
      <p className="text-sm text-[var(--text-secondary)]">{description}</p>
    </div>
  )
}
