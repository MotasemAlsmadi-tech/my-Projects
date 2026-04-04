export const PRIORITY_MAP = {
  1: { label: 'Critical', color: '#d92b3a', bg: 'bg-priority-critical', text: 'text-priority-critical', tailwind: 'priority-critical' },
  2: { label: 'High',     color: '#e8730a', bg: 'bg-priority-high',     text: 'text-priority-high',     tailwind: 'priority-high' },
  3: { label: 'Moderate', color: '#c8950a', bg: 'bg-priority-moderate', text: 'text-priority-moderate', tailwind: 'priority-moderate' },
  4: { label: 'Low',      color: '#0070d2', bg: 'bg-priority-low',      text: 'text-priority-low',      tailwind: 'priority-low' },
  5: { label: 'Planning', color: '#706e6b', bg: 'bg-priority-planning', text: 'text-priority-planning', tailwind: 'priority-planning' },
}

export const STATE_MAP = {
  1: { label: 'New',         color: '#0070d2' },
  2: { label: 'In Progress', color: '#e8730a' },
  3: { label: 'On Hold',     color: '#706e6b' },
  6: { label: 'Resolved',    color: '#2e7d32' },
  7: { label: 'Closed',      color: '#4caf50' },
  8: { label: 'Cancelled',   color: '#9e9e9e' },
}

export const CATEGORIES = [
  'Network',
  'Hardware',
  'Software',
  'Security',
  'Access',
  'Email',
  'Database',
  'Application',
  'Infrastructure',
  'Other',
]

export const ASSIGNMENT_GROUPS = [
  'IT Help Desk',
  'Network Operations',
  'Security Team',
  'Database Admin',
  'Application Support',
  'Infrastructure Team',
]

export const OPEN_STATES = [1, 2]  // New, In Progress

export const PRIORITY_COLORS = {
  1: '#d92b3a',
  2: '#e8730a',
  3: '#c8950a',
  4: '#0070d2',
  5: '#706e6b',
}

export const PRIORITY_LABELS = {
  1: 'Critical',
  2: 'High',
  3: 'Moderate',
  4: 'Low',
  5: 'Planning',
}

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]
export const DEFAULT_PAGE_SIZE = 25
