import { Download, RefreshCw } from 'lucide-react'
import { PRIORITY_MAP, STATE_MAP } from '../../config/constants.js'

function incidentsToCSV(incidents) {
  const headers = ['Number', 'Description', 'Priority', 'Category', 'Assignment Group', 'Opened At', 'State']
  const rows = incidents.map((i) => [
    i.number,
    `"${(i.shortDescription ?? '').replace(/"/g, '""')}"`,
    PRIORITY_MAP[i.priority]?.label ?? i.priority,
    i.category ?? '',
    i.assignmentGroup ?? '',
    i.openedAt ? new Intl.DateTimeFormat('en-US').format(i.openedAt) : '',
    STATE_MAP[i.state]?.label ?? i.state,
  ])
  return [headers, ...rows].map((r) => r.join(',')).join('\n')
}

export function TableToolbar({ total, filtered, incidents, isRefetching }) {
  function handleExport() {
    const csv = incidentsToCSV(incidents)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `incidents-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b"
      style={{ borderColor: 'var(--border)' }}>
      <div className="flex items-center gap-2">
        <span className="sn-section-header text-sm">
          Incidents
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ background: 'var(--badge-bg)', color: 'var(--text-secondary)' }}>
          {filtered}
        </span>
        {isRefetching && (
          <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ color: 'var(--text-secondary)' }} />
        )}
      </div>

      <button
        onClick={handleExport}
        disabled={filtered === 0}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors disabled:opacity-40"
        style={{
          background: 'var(--bg-surface)',
          borderColor: 'var(--border)',
          color: 'var(--text-secondary)',
        }}
      >
        <Download className="w-3.5 h-3.5" />
        Export CSV
      </button>
    </div>
  )
}
