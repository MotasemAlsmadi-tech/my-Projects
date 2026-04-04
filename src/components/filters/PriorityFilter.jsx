import { Checkbox } from '../ui/Checkbox.jsx'
import { PRIORITY_MAP, PRIORITY_COLORS } from '../../config/constants.js'

export function PriorityFilter({ selected, onToggle }) {
  return (
    <div className="space-y-2">
      {Object.entries(PRIORITY_MAP).map(([key, { label }]) => {
        const id = Number(key)
        return (
          <label key={id} className="flex items-center gap-2 cursor-pointer group">
            <Checkbox
              checked={selected.includes(id)}
              onChange={() => onToggle(id)}
            />
            <span
              className="w-2 h-2 rounded-full flex-none"
              style={{ background: PRIORITY_COLORS[id] }}
            />
            <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{label}</span>
          </label>
        )
      })}
    </div>
  )
}
