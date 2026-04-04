import clsx from 'clsx'

const variants = {
  primary:   'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white border-transparent',
  secondary: 'bg-[var(--bg-surface)] hover:bg-[var(--bg-primary)] text-[var(--text-primary)] border-[var(--border)]',
  ghost:     'bg-transparent hover:bg-[var(--bg-primary)] text-[var(--text-secondary)] border-transparent',
  danger:    'bg-priority-critical hover:bg-red-700 text-white border-transparent',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-sm',
}

export function Button({ variant = 'secondary', size = 'md', className, children, ...props }) {
  return (
    <button
      className={clsx(
        'inline-flex items-center gap-2 font-medium rounded-lg border transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
