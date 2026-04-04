import { PRIORITY_MAP, PRIORITY_COLORS, STATE_MAP } from '../../config/constants.js'

export function PriorityBadge({ priority }) {
  const meta = PRIORITY_MAP[priority]
  const color = PRIORITY_COLORS[priority] ?? '#706e6b'
  if (!meta) return null
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-badge text-xs font-semibold"
      style={{
        background: `${color}18`,
        color,
        border: `1px solid ${color}35`,
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full flex-none" style={{ background: color }} />
      {meta.label}
    </span>
  )
}

export function StateBadge({ state }) {
  const meta = STATE_MAP[state]
  if (!meta) return <span className="text-xs text-[var(--text-secondary)]">Unknown</span>
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-badge text-xs font-medium"
      style={{
        background: `${meta.color}18`,
        color: meta.color,
        border: `1px solid ${meta.color}35`,
      }}
    >
      {meta.label}
    </span>
  )
}
