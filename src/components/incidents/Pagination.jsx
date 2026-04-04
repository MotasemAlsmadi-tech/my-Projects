import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PAGE_SIZE_OPTIONS } from '../../config/constants.js'

function PageButton({ page, current, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-8 h-8 rounded text-xs font-medium transition-colors"
      style={
        page === current
          ? { background: 'var(--accent)', color: '#fff' }
          : { background: 'transparent', color: 'var(--text-secondary)' }
      }
    >
      {page}
    </button>
  )
}

export function Pagination({ page, pageSize, total, onPage, onPageSize }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  // Build page number buttons with ellipsis
  const pages = []
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    pages.push(1)
    if (page > 3) pages.push('…')
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i)
    if (page < totalPages - 2) pages.push('…')
    pages.push(totalPages)
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t"
      style={{ borderColor: 'var(--border)' }}>
      <div className="flex items-center gap-2">
        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {total === 0 ? 'No results' : `Showing ${from}–${to} of ${total}`}
        </span>
        <select
          value={pageSize}
          onChange={(e) => onPageSize(Number(e.target.value))}
          className="text-xs rounded border px-1.5 py-1"
          style={{ background: 'var(--input-bg)', color: 'var(--text-secondary)', borderColor: 'var(--border)' }}
        >
          {PAGE_SIZE_OPTIONS.map((s) => (
            <option key={s} value={s}>{s} / page</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          className="w-8 h-8 rounded flex items-center justify-center disabled:opacity-30 hover:bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pages.map((p, i) =>
          p === '…'
            ? <span key={`e${i}`} className="w-8 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>…</span>
            : <PageButton key={p} page={p} current={page} onClick={() => onPage(p)} />
        )}

        <button
          onClick={() => onPage(page + 1)}
          disabled={page === totalPages}
          className="w-8 h-8 rounded flex items-center justify-center disabled:opacity-30 hover:bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
