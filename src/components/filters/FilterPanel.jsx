import { useState } from 'react'
import { ChevronDown, ChevronRight, RotateCcw } from 'lucide-react'
import { SearchFilter } from './SearchFilter.jsx'
import { PriorityFilter } from './PriorityFilter.jsx'
import { CategoryFilter } from './CategoryFilter.jsx'
import { AssignmentGroupFilter } from './AssignmentGroupFilter.jsx'
import { DateRangeFilter } from './DateRangeFilter.jsx'

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b" style={{ borderColor: 'var(--border)' }}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[var(--bg-primary)] transition-colors"
      >
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
          {title}
        </span>
        {open
          ? <ChevronDown className="w-4 h-4 text-[var(--text-secondary)]" />
          : <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
        }
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  )
}

export function FilterPanel({ filters, setSearch, toggleMulti, setDate, clearFilter, clearAll, activeCount }) {
  return (
    <div>
      <FilterSection title="Search">
        <SearchFilter value={filters.search} onChange={setSearch} />
      </FilterSection>

      <FilterSection title="Priority">
        <PriorityFilter
          selected={filters.priority}
          onToggle={(v) => toggleMulti('priority', v)}
        />
      </FilterSection>

      <FilterSection title="Category" defaultOpen={false}>
        <CategoryFilter
          selected={filters.category}
          onToggle={(v) => toggleMulti('category', v)}
        />
      </FilterSection>

      <FilterSection title="Assignment Group" defaultOpen={false}>
        <AssignmentGroupFilter
          selected={filters.assignmentGroup}
          onToggle={(v) => toggleMulti('assignmentGroup', v)}
        />
      </FilterSection>

      <FilterSection title="Date Opened" defaultOpen={false}>
        <DateRangeFilter
          dateFrom={filters.dateFrom}
          dateTo={filters.dateTo}
          onChangeFrom={(v) => setDate('dateFrom', v)}
          onChangeTo={(v) => setDate('dateTo', v)}
        />
      </FilterSection>

      {activeCount > 0 && (
        <div className="px-4 py-3">
          <button
            onClick={clearAll}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border text-sm font-medium transition-colors hover:bg-[var(--bg-primary)]"
            style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)' }}
          >
            <RotateCcw className="w-4 h-4" />
            Reset all filters
          </button>
        </div>
      )}
    </div>
  )
}
