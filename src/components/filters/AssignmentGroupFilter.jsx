import { Checkbox } from '../ui/Checkbox.jsx'
import { ASSIGNMENT_GROUPS } from '../../config/constants.js'

export function AssignmentGroupFilter({ selected, onToggle }) {
  return (
    <div className="space-y-2">
      {ASSIGNMENT_GROUPS.map((group) => (
        <Checkbox
          key={group}
          label={group}
          checked={selected.includes(group)}
          onChange={() => onToggle(group)}
        />
      ))}
    </div>
  )
}
