import { CATEGORIES, ASSIGNMENT_GROUPS } from '../config/constants.js'

const DESCRIPTIONS = [
  'Unable to login to VPN client',
  'Email not syncing on mobile device',
  'Printer offline on 3rd floor',
  'Laptop running extremely slow',
  'Cannot access shared drive',
  'Application crashes on startup',
  'Network connection dropping intermittently',
  'Password reset request',
  'Monitor not displaying correctly',
  'Software license expired',
  'Server disk space critically low',
  'Database backup failed overnight',
  'SSL certificate expiring in 7 days',
  'User account locked out after failed logins',
  'Firewall blocking legitimate traffic',
  'Remote desktop connection refused',
  'Audio/video not working in Teams meeting',
  'Outlook calendar sync issues',
  'CRM application returning 500 error',
  'Internet speed significantly degraded',
  'USB device not recognized',
  'Antivirus update failing on endpoint',
  'File server not accessible from remote site',
  'Web application throwing timeout errors',
  'Batch job failed to complete',
  'Data migration script errored out',
  'WiFi drops when moving between floors',
  'Multi-factor authentication not working',
  'Payroll system inaccessible',
  'Critical production database unresponsive',
  'Suspicious login attempts detected',
  'Ransomware alert on workstation',
  'Switch port showing errors',
  'Load balancer health check failing',
  'API gateway returning 503 errors',
  'Container orchestration pod crash looping',
  'Backup job taking longer than SLA window',
  'DNS resolution failing for internal hosts',
  'NTP sync drifting on critical servers',
  'LDAP authentication failing for subset of users',
]

const CALLERS = [
  'john.doe', 'jane.smith', 'alice.johnson', 'bob.williams',
  'carol.brown', 'dave.jones', 'eve.davis', 'frank.miller',
  'grace.wilson', 'henry.moore', 'iris.taylor', 'jack.anderson',
]

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomDate(daysBack) {
  const now = new Date()
  const past = new Date(now - daysBack * 24 * 60 * 60 * 1000)
  return new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()))
}

function weightedPriority() {
  const rand = Math.random()
  if (rand < 0.08) return 1   // Critical: 8%
  if (rand < 0.22) return 2   // High: 14%
  if (rand < 0.52) return 3   // Moderate: 30%
  if (rand < 0.82) return 4   // Low: 30%
  return 5                     // Planning: 18%
}

function weightedState() {
  const rand = Math.random()
  if (rand < 0.45) return 1  // New: 45%
  return 2                    // In Progress: 55%
}

let incidentCounter = 1000100

function generateIncident() {
  const id = incidentCounter++
  const openedAt = randomDate(90)
  const priority = weightedPriority()
  const state = weightedState()

  return {
    sysId: `${id}abcdef1234567890abcdef12345678`,
    number: `INC${String(id).padStart(7, '0')}`,
    shortDescription: randomFrom(DESCRIPTIONS),
    priority,
    category: randomFrom(CATEGORIES),
    assignmentGroup: Math.random() > 0.1 ? randomFrom(ASSIGNMENT_GROUPS) : null,
    openedAt,
    state,
    callerId: randomFrom(CALLERS),
    updatedAt: new Date(openedAt.getTime() + randomInt(0, 72) * 60 * 60 * 1000),
  }
}

export const MOCK_INCIDENTS = Array.from({ length: 175 }, generateIncident)

export function filterMockIncidents(filters) {
  let result = [...MOCK_INCIDENTS]

  if (filters.search) {
    const q = filters.search.toLowerCase()
    result = result.filter(
      (i) =>
        i.shortDescription.toLowerCase().includes(q) ||
        i.number.toLowerCase().includes(q) ||
        i.callerId.toLowerCase().includes(q)
    )
  }

  if (filters.priority && filters.priority.length > 0) {
    const priorities = filters.priority.map(Number)
    result = result.filter((i) => priorities.includes(i.priority))
  }

  if (filters.category && filters.category.length > 0) {
    result = result.filter((i) => filters.category.includes(i.category))
  }

  if (filters.assignmentGroup && filters.assignmentGroup.length > 0) {
    result = result.filter((i) => filters.assignmentGroup.includes(i.assignmentGroup))
  }

  if (filters.dateFrom) {
    const from = new Date(filters.dateFrom)
    result = result.filter((i) => i.openedAt >= from)
  }

  if (filters.dateTo) {
    const to = new Date(filters.dateTo)
    to.setHours(23, 59, 59, 999)
    result = result.filter((i) => i.openedAt <= to)
  }

  return result
}
