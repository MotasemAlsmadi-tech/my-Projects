import { useState } from 'react'
import { ChevronDown, ChevronUp, BarChart2 } from 'lucide-react'
import { KPICards } from './KPICards.jsx'
import { PriorityPieChart } from './PriorityPieChart.jsx'
import { CategoryBarChart } from './CategoryBarChart.jsx'
import { IncidentsTimelineChart } from './IncidentsTimelineChart.jsx'

export function InsightsSection({ incidents }) {
  const [open, setOpen] = useState(true)

  return (
    <section className="px-4 pt-4">
      {/* Section header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between mb-3 group"
      >
        <span className="sn-section-header">
          <BarChart2 className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          Insights & Analytics
        </span>
        <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-secondary)' }}>
          {open ? 'Collapse' : 'Expand'}
          {open
            ? <ChevronUp className="w-4 h-4" />
            : <ChevronDown className="w-4 h-4" />
          }
        </span>
      </button>

      {open && (
        <div className="space-y-3">
          {/* KPI row */}
          <KPICards incidents={incidents} />

          {/* Charts row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="sn-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
                By Priority
              </p>
              <PriorityPieChart incidents={incidents} />
            </div>

            <div className="sn-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
                By Category (Top 10)
              </p>
              <CategoryBarChart incidents={incidents} />
            </div>

            <div className="sn-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
                Opened — Last 30 Days
              </p>
              <IncidentsTimelineChart incidents={incidents} />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
