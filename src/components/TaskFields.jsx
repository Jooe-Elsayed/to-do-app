import { PRIORITIES } from '../lib/tasks'

// Due date and priority, shared by the "add" and "edit" forms
export default function TaskFields({ due, priority, onDueChange, onPriorityChange }) {
  return (
    <>
      <label className="field">
        <span>Due</span>
        <input
          type="date"
          value={due}
          onChange={(event) => onDueChange(event.target.value)}
        />
      </label>
      <label className="field">
        <span>Priority</span>
        <select
          value={priority}
          onChange={(event) => onPriorityChange(event.target.value)}
        >
          {PRIORITIES.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </>
  )
}
