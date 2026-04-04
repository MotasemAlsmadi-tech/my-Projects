import { useReducer, useCallback } from 'react'

const INITIAL_FILTERS = {
  search: '',
  priority: [],
  category: [],
  assignmentGroup: [],
  dateFrom: '',
  dateTo: '',
}

function filtersReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, search: action.value }

    case 'TOGGLE_MULTI': {
      const current = state[action.key] || []
      const exists = current.includes(action.value)
      return {
        ...state,
        [action.key]: exists
          ? current.filter((v) => v !== action.value)
          : [...current, action.value],
      }
    }

    case 'SET_DATE':
      return { ...state, [action.key]: action.value }

    case 'CLEAR_FILTER':
      return { ...state, [action.key]: INITIAL_FILTERS[action.key] }

    case 'CLEAR_ALL':
      return { ...INITIAL_FILTERS }

    default:
      return state
  }
}

export function useFilters() {
  const [filters, dispatch] = useReducer(filtersReducer, INITIAL_FILTERS)

  const setSearch = useCallback((value) => dispatch({ type: 'SET_SEARCH', value }), [])
  const toggleMulti = useCallback((key, value) => dispatch({ type: 'TOGGLE_MULTI', key, value }), [])
  const setDate = useCallback((key, value) => dispatch({ type: 'SET_DATE', key, value }), [])
  const clearFilter = useCallback((key) => dispatch({ type: 'CLEAR_FILTER', key }), [])
  const clearAll = useCallback(() => dispatch({ type: 'CLEAR_ALL' }), [])

  const activeCount = [
    filters.search ? 1 : 0,
    filters.priority.length,
    filters.category.length,
    filters.assignmentGroup.length,
    filters.dateFrom ? 1 : 0,
    filters.dateTo ? 1 : 0,
  ].reduce((a, b) => a + b, 0)

  return { filters, setSearch, toggleMulti, setDate, clearFilter, clearAll, activeCount }
}
