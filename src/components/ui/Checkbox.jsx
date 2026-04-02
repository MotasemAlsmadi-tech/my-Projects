import clsx from 'clsx'

export function Checkbox({ label, checked, onChange, className }) {
  return (
    <label className={clsx('flex items-center gap-2 cursor-pointer select-none group', className)}>
      <div className="relative flex items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div
          className={clsx(
            'w-4 h-4 rounded border-2 transition-colors duration-150 flex items-center justify-center',
            checked
              ? 'bg-[var(--accent)] border-[var(--accent)]'
              : 'bg-[var(--input-bg)] border-[var(--border-strong)] group-hover:border-[var(--accent)]'
          )}
        >
          {checked && (
            <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      </div>
      {label && (
        <span className="text-sm text-[var(--text-primary)]">{label}</span>
      )}
    </label>
  )
}
