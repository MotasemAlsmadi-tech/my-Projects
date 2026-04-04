import { PriorityBadge, StateBadge } from './IncidentsBadge.jsx'

function formatDate(d) {
  if (!d) return '—'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  }).format(d)
}

export function IncidentsTableRow({ incident }) {
  return (
    <tr className="sn-table-row">
      <td className="sn-table-td font-mono text-xs font-medium" style={{ color: 'var(--accent)' }}>
        {incident.number}
      </td>
      <td className="sn-table-td max-w-xs">
        <span className="line-clamp-2 leading-snug">{incident.shortDescription}</span>
      </td>
      <td className="sn-table-td">
        <PriorityBadge priority={incident.priority} />
      </td>
      <td className="sn-table-td text-sm" style={{ color: 'var(--text-secondary)' }}>
        {incident.category || '—'}
      </td>
      <td className="sn-table-td text-sm max-w-[160px] truncate" style={{ color: 'var(--text-secondary)' }}>
        {incident.assignmentGroup || <span className="italic opacity-60">Unassigned</span>}
      </td>
      <td className="sn-table-td text-sm whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
        {formatDate(incident.openedAt)}
      </td>
      <td className="sn-table-td">
        <StateBadge state={incident.state} />
      </td>
    </tr>
  )
}
