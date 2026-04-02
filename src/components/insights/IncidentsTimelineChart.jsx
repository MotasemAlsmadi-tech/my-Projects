import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts'
import { useTheme } from '../../context/ThemeContext.jsx'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="sn-card px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{label}</p>
      <p style={{ color: 'var(--text-secondary)' }}>{payload[0].value} opened</p>
    </div>
  )
}

function formatDate(d) {
  return `${d.getMonth() + 1}/${d.getDate()}`
}

export function IncidentsTimelineChart({ incidents }) {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#334155' : '#e5e7eb'
  const textColor = theme === 'dark' ? '#94a3b8' : '#6b7280'
  const lineColor = theme === 'dark' ? '#38bdf8' : '#0070d2'

  // Bucket incidents by day for last 30 days
  const now = new Date()
  const buckets = {}
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    d.setHours(0, 0, 0, 0)
    buckets[d.toDateString()] = { date: d, count: 0 }
  }

  incidents.forEach((inc) => {
    const d = new Date(inc.openedAt)
    d.setHours(0, 0, 0, 0)
    const key = d.toDateString()
    if (buckets[key]) buckets[key].count++
  })

  const data = Object.values(buckets).map((b) => ({
    date: formatDate(b.date),
    count: b.count,
  }))

  // Show every 5th label to avoid crowding
  const tickFormatter = (_, idx) => (idx % 5 === 0 ? data[idx]?.date ?? '' : '')

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ left: 0, right: 8, top: 4, bottom: 4 }}>
        <defs>
          <linearGradient id="incGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={lineColor} stopOpacity={0.25} />
            <stop offset="95%" stopColor={lineColor} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: textColor }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v, i) => (i % 5 === 0 ? v : '')}
          interval={0}
        />
        <YAxis
          tick={{ fontSize: 11, fill: textColor }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
          width={28}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="count"
          stroke={lineColor}
          strokeWidth={2}
          fill="url(#incGradient)"
          dot={false}
          activeDot={{ r: 4, fill: lineColor, strokeWidth: 0 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
