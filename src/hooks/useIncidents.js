import { useQuery } from '@tanstack/react-query'
import { fetchIncidents } from '../services/incidentService.js'

export function useIncidents(filters) {
  return useQuery({
    queryKey: ['incidents', filters],
    queryFn: () => fetchIncidents(filters),
    staleTime: 60_000,
    refetchInterval: 120_000,
    placeholderData: (prev) => prev,
  })
}
