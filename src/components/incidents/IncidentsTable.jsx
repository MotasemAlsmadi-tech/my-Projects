import { useState } from 'react'
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import { IncidentsTableRow } from './IncidentsTableRow.jsx'
import { SkeletonRow } from '../ui/Skeleton.jsx'
import { EmptyState } from '../ui/EmptyState.jsx'

const COLUMNS = [
  { key: 'number',           label: 'Number',          sortable: true  },
  { key: 'shortDescription', label: 'Description',     sortable: false },
  { key: 'priority',         label: 'Priority',        sortable: true  },
  { key: 'category',         label: 'Category',        sortable: true  },
  { key: 'assignmentGroup',  label: 'Assignment Group', sortable: true  },
  { key: 'openedAt',         label: 'Opened',          sortable: true  },
  { key: 'state',            label: 'State',           sortable: true  },
]

function SortIcon({ column, sortKey, sortDir }) {
  if (column.key !== sortKey) return <ChevronsUpDown className="w-3.5 h-3.5 opacity-30" />
  return sortDir === 'asc'
    ? <ChevronUp className="w-3.5 h-3.5" />
    : <ChevronDown className="w-3.5 h-3.5" />
}

export function IncidentsTable({ incidents, isLoading, pageItems }) {
  const [sortKey, setSortKey] = useState('openedAt')
  const [sortDir, setSortDir] = useState('desc')

  function handleSort(col) {
    if (!col.sortable) return
    if (sortKey === col.key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(col.key)
      setSortDir('asc')
    }
  }

  const sorted = [...(pageItems ?? [])].sort((a, b) => {
    const av = a[sortKey]
    const bv = b[sortKey]
    let cmp = 0
    if (av == null) cmp = 1
    else if (bv == null) cmp = -1
    else if (av < bv) cmp = -1
    else if (av > bv) cmp = 1
    return sortDir === 'asc' ? cmp : -cmp
  })

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse min-w-[700px]">
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={`sn-table-th ${col.sortable ? 'cursor-pointer hover:text-[var(--text-primary)] select-none' : ''}`}
                onClick={() => handleSort(col)}
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {col.sortable && (
                    <SortIcon column={col} sortKey={sortKey} sortDir={sortDir} />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
            : sorted.length === 0
              ? (
                <tr>
                  <td colSpan={COLUMNS.length}>
                    <EmptyState />
                  </td>
                </tr>
              )
              : sorted.map((inc) => (
                <IncidentsTableRow key={inc.sysId ?? inc.number} incident={inc} />
              ))
          }
        </tbody>
      </table>
    </div>
  )
}
