import { useState } from 'react'
import { TableToolbar } from './TableToolbar.jsx'
import { IncidentsTable } from './IncidentsTable.jsx'
import { Pagination } from './Pagination.jsx'
import { FilterChips } from '../filters/FilterChips.jsx'
import { DEFAULT_PAGE_SIZE } from '../../config/constants.js'

export function IncidentsSection({
  incidents, isLoading, isRefetching,
  filters, toggleMulti, setSearch, setDate, clearAll,
}) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)

  // Reset to page 1 when filters change — handled via key on incidents length
  const totalPages = Math.ceil(incidents.length / pageSize)
  const safePage = Math.min(page, totalPages || 1)
  const pageItems = incidents.slice((safePage - 1) * pageSize, safePage * pageSize)

  function handlePageSize(size) {
    setPageSize(size)
    setPage(1)
  }

  return (
    <section className="px-4 pt-3 pb-6">
      <div className="sn-card overflow-hidden" style={{ padding: 0 }}>
        <TableToolbar
          total={incidents.length}
          filtered={incidents.length}
          incidents={incidents}
          isRefetching={isRefetching}
        />
        <FilterChips
          filters={filters}
          toggleMulti={toggleMulti}
          setSearch={setSearch}
          setDate={setDate}
          clearAll={clearAll}
        />
        <IncidentsTable
          incidents={incidents}
          isLoading={isLoading}
          pageItems={pageItems}
        />
        <Pagination
          page={safePage}
          pageSize={pageSize}
          total={incidents.length}
          onPage={setPage}
          onPageSize={handlePageSize}
        />
      </div>
    </section>
  )
}
