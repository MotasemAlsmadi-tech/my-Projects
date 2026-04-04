import { useState, useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { AppShell } from './components/layout/AppShell.jsx'
import { InsightsSection } from './components/insights/InsightsSection.jsx'
import { IncidentsSection } from './components/incidents/IncidentsSection.jsx'
import { useFilters } from './hooks/useFilters.js'
import { useIncidents } from './hooks/useIncidents.js'

function formatRelativeTime(date) {
  if (!date) return null
  const diff = Math.floor((Date.now() - date.getTime()) / 1000)
  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  return `${Math.floor(diff / 3600)}h ago`
}

export default function App() {
  const queryClient = useQueryClient()
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const { filters, setSearch, toggleMulti, setDate, clearFilter, clearAll, activeCount } = useFilters()
  const { data: incidents = [], isLoading, isFetching, isRefetching } = useIncidents(filters)

  const handleRefresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['incidents'] })
    setLastUpdated(new Date())
  }, [queryClient])

  const filterProps = {
    filters, setSearch, toggleMulti, setDate, clearFilter, clearAll, activeCount,
  }

  return (
    <AppShell
      filterProps={filterProps}
      onRefresh={handleRefresh}
      isRefreshing={isFetching}
      lastUpdated={formatRelativeTime(lastUpdated)}
    >
      <div className="space-y-0 min-h-full">
        <InsightsSection incidents={incidents} />
        <IncidentsSection
          incidents={incidents}
          isLoading={isLoading}
          isRefetching={isRefetching}
          filters={filters}
          toggleMulti={toggleMulti}
          setSearch={setSearch}
          setDate={setDate}
          clearAll={clearAll}
        />
      </div>
    </AppShell>
  )
}
