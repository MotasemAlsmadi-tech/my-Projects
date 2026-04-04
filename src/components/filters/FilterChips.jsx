import { X } from 'lucide-react'
import { PRIORITY_MAP, PRIORITY_COLORS } from '../../config/constants.js'

function Chip({ label, color, onRemove }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
      style={
        color
          ? { background: `${color}18`, color, borderColor: `${color}40` }
          : { background: 'var(--badge-bg)', color: 'var(--text-primary)', borderColor: 'var(--border)' }
      }
    >
      {label}
      <button onClick={onRemove} className="hover:opacity-70">
        <X className="w-3 h-3" />
      </button>
    </span>
  )
}

export function FilterChips({ filters, toggleMulti, setSearch, setDate, clearAll }) {
  const chips = []

  if (filters.search) {
    chips.push(
      <Chip key="search" label={`"${filters.search}"`} onRemove={() => setSearch('')} />
    )
  }

  filters.priority.forEach((p) => {
    chips.push(
      <Chip
        key={`priority-${p}`}
        label={PRIORITY_MAP[p]?.label ?? p}
        color={PRIORITY_COLORS[p]}
        onRemove={() => toggleMulti('priority', p)}
      />
    )
  })

  filters.category.forEach((c) => {
    chips.push(
      <Chip key={`category-${c}`} label={c} onRemove={() => toggleMulti('category', c)} />
    )
  })

  filters.assignmentGroup.forEach((g) => {
    chips.push(
      <Chip key={`group-${g}`} label={g} onRemove={() => toggleMulti('assignmentGroup', g)} />
    )
  })

  if (filters.dateFrom) {
    chips.push(
      <Chip key="dateFrom" label={`From ${filters.dateFrom}`} onRemove={() => setDate('dateFrom', '')} />
    )
  }

  if (filters.dateTo) {
    chips.push(
      <Chip key="dateTo" label={`To ${filters.dateTo}`} onRemove={() => setDate('dateTo', '')} />
    )
  }

  if (chips.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2 px-4 pt-3 pb-1">
      {chips}
      {chips.length > 1 && (
        <button
          onClick={clearAll}
          className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-2"
        >
          Clear all
        </button>
      )}
    </div>
  )
}
