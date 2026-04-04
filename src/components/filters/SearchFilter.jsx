import { Search, X } from 'lucide-react'

export function SearchFilter({ value, onChange }) {
  return (
    <div className="relative">
      <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] pointer-events-none" />
      <input
        type="text"
        placeholder="Search incidents…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="sn-input pl-8 pr-8"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
