import { apiClient } from '../config/api.js'
import { filterMockIncidents } from './mockData.js'

const USE_MOCK = import.meta.env.VITE_USE_MOCK_DATA !== 'false'

const SN_FIELDS = [
  'number',
  'short_description',
  'priority',
  'category',
  'assignment_group',
  'opened_at',
  'state',
  'caller_id',
  'sys_id',
].join(',')

function buildQuery(filters) {
  const parts = ['state=1^ORstate=2']

  if (filters.priority?.length > 0) {
    const sub = filters.priority.map((p) => `priority=${p}`).join('^OR')
    parts.push(`(${sub})`)
  }

  if (filters.category?.length > 0) {
    const sub = filters.category.map((c) => `category=${c}`).join('^OR')
    parts.push(`(${sub})`)
  }

  if (filters.assignmentGroup?.length > 0) {
    const sub = filters.assignmentGroup
      .map((g) => `assignment_group.nameLIKE${g}`)
      .join('^OR')
    parts.push(`(${sub})`)
  }

  if (filters.dateFrom) {
    parts.push(`opened_at>=${filters.dateFrom}`)
  }

  if (filters.dateTo) {
    parts.push(`opened_at<=${filters.dateTo} 23:59:59`)
  }

  if (filters.search) {
    parts.push(
      `(short_descriptionLIKE${filters.search}^ORnumberLIKE${filters.search}^ORcaller_id.nameLIKE${filters.search})`
    )
  }

  return parts.join('^')
}

function transformRecord(raw) {
  const getValue = (field) =>
    typeof field === 'object' && field !== null ? field.value ?? field.display_value : field

  return {
    sysId:           getValue(raw.sys_id),
    number:          getValue(raw.number),
    shortDescription: getValue(raw.short_description),
    priority:        Number(getValue(raw.priority)),
    category:        getValue(raw.category),
    assignmentGroup: getValue(raw.assignment_group),
    openedAt:        new Date(getValue(raw.opened_at)),
    state:           Number(getValue(raw.state)),
    callerId:        getValue(raw.caller_id),
    updatedAt:       raw.sys_updated_on ? new Date(getValue(raw.sys_updated_on)) : null,
  }
}

export async function fetchIncidents(filters = {}) {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 400))
    return filterMockIncidents(filters)
  }

  const params = {
    sysparm_query: buildQuery(filters),
    sysparm_fields: SN_FIELDS,
    sysparm_limit: 1000,
    sysparm_display_value: false,
    sysparm_exclude_reference_link: true,
  }

  const res = await apiClient.get('/api/now/table/incident', { params })
  return (res.data?.result ?? []).map(transformRecord)
}
