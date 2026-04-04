export function KPICard({ icon: Icon, value, label, color = 'var(--accent)', subLabel }) {
  return (
    <div
      className="sn-card p-4 flex items-start gap-3 hover:shadow-card-hover transition-shadow"
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center flex-none"
        style={{ background: `${color}18` }}
      >
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold leading-none" style={{ color: 'var(--text-primary)' }}>
          {value}
        </p>
        <p className="text-xs font-medium mt-1" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </p>
        {subLabel && (
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)', opacity: 0.7 }}>
            {subLabel}
          </p>
        )}
      </div>
    </div>
  )
}
