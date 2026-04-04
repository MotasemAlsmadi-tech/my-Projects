import clsx from 'clsx'

export function Badge({ children, color, className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded-badge text-xs font-semibold',
        className
      )}
      style={color ? { backgroundColor: `${color}20`, color, borderColor: `${color}40`, border: '1px solid' } : undefined}
    >
      {children}
    </span>
  )
}
