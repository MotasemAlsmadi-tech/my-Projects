import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { PRIORITY_MAP, PRIORITY_COLORS } from '../../config/constants.js'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div className="sn-card px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{name}</p>
      <p style={{ color: 'var(--text-secondary)' }}>{value} incidents</p>
    </div>
  )
}

export function PriorityPieChart({ incidents }) {
  const counts = {}
  incidents.forEach((i) => {
    counts[i.priority] = (counts[i.priority] || 0) + 1
  })

  const data = Object.entries(counts)
    .filter(([, v]) => v > 0)
    .map(([key, count]) => ({
      name: PRIORITY_MAP[Number(key)]?.label ?? `P${key}`,
      value: count,
      priority: Number(key),
    }))
    .sort((a, b) => a.priority - b.priority)

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-40 text-sm" style={{ color: 'var(--text-secondary)' }}>
        No data
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={85}
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((entry) => (
            <Cell key={entry.priority} fill={PRIORITY_COLORS[entry.priority]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => (
            <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
