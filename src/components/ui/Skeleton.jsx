import clsx from 'clsx'

export function Skeleton({ className }) {
  return (
    <div
      className={clsx(
        'rounded animate-pulse bg-[var(--border)]',
        className
      )}
    />
  )
}

export function SkeletonRow() {
  return (
    <tr>
      {[140, 280, 80, 100, 150, 100, 80].map((w, i) => (
        <td key={i} className="sn-table-td">
          <Skeleton className="h-4" style={{ width: w }} />
        </td>
      ))}
    </tr>
  )
}
