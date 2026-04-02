import clsx from 'clsx'

export function Card({ children, className, padding = true, ...props }) {
  return (
    <div
      className={clsx('sn-card', padding && 'p-4', className)}
      {...props}
    >
      {children}
    </div>
  )
}
