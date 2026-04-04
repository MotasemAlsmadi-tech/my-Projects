import { AlertTriangle, TrendingUp, Users, Activity } from 'lucide-react'
import { KPICard } from './KPICard.jsx'

export function KPICards({ incidents }) {
  const total = incidents.length
  const critical = incidents.filter((i) => i.priority === 1).length
  const high = incidents.filter((i) => i.priority === 2).length
  const unassigned = incidents.filter((i) => !i.assignmentGroup).length
  const assignedPct = total > 0 ? Math.round(((total - unassigned) / total) * 100) : 0

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <KPICard
        icon={Activity}
        value={total}
        label="Total Open Incidents"
        color="var(--accent)"
      />
      <KPICard
        icon={AlertTriangle}
        value={critical}
        label="Critical"
        color="#d92b3a"
        subLabel={`${total > 0 ? Math.round((critical / total) * 100) : 0}% of total`}
      />
      <KPICard
        icon={TrendingUp}
        value={high}
        label="High Priority"
        color="#e8730a"
        subLabel={`${total > 0 ? Math.round((high / total) * 100) : 0}% of total`}
      />
      <KPICard
        icon={Users}
        value={`${assignedPct}%`}
        label="Assigned"
        color="#2e7d32"
        subLabel={`${unassigned} unassigned`}
      />
    </div>
  )
}
