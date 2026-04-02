import { X } from 'lucide-react'
import { FilterPanel } from '../filters/FilterPanel.jsx'

export function Sidebar({ open, onClose, filters, setSearch, toggleMulti, setDate, clearFilter, clearAll, activeCount }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-14 bottom-0 left-0 z-30 w-72
          lg:relative lg:top-0 lg:bottom-0 lg:z-auto
          flex flex-col flex-none
          transition-transform duration-200 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        style={{ background: 'var(--bg-surface)', borderRight: '1px solid var(--border)' }}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: 'var(--border)' }}>
          <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Filters
            {activeCount > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded-full text-xs bg-[var(--accent)] text-white">
                {activeCount}
              </span>
            )}
          </span>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded flex items-center justify-center hover:bg-[var(--bg-primary)] text-[var(--text-secondary)] lg:hidden"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter panel */}
        <div className="flex-1 overflow-y-auto">
          <FilterPanel
            filters={filters}
            setSearch={setSearch}
            toggleMulti={toggleMulti}
            setDate={setDate}
            clearFilter={clearFilter}
            clearAll={clearAll}
            activeCount={activeCount}
          />
        </div>
      </aside>
    </>
  )
}
