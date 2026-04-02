import clsx from 'clsx'

export function Input({ className, ...props }) {
  return (
    <input
      className={clsx('sn-input', className)}
      {...props}
    />
  )
}
