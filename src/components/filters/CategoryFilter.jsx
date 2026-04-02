import { Checkbox } from '../ui/Checkbox.jsx'
import { CATEGORIES } from '../../config/constants.js'

export function CategoryFilter({ selected, onToggle }) {
  return (
    <div className="space-y-2">
      {CATEGORIES.map((cat) => (
        <Checkbox
          key={cat}
          label={cat}
          checked={selected.includes(cat)}
          onChange={() => onToggle(cat)}
        />
      ))}
    </div>
  )
}
