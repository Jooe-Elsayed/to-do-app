import { useState } from 'react'
import { formatDate } from '../lib/dates'
import TaskFields from './TaskFields'

export default function TaskItem({ task, showDate, onUpdate, onRemove }) {
  const [draft, setDraft] = useState(null)

  function handleSave(event) {
    event.preventDefault()
    const title = draft.title.trim()
    if (!title) return
    onUpdate(task.id, { ...draft, title })
    setDraft(null)
  }

  if (draft) {
    return (
      <li>
        <form
          className="task-form is-editing"
          onSubmit={handleSave}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setDraft(null)
          }}
        >
          <input
            autoFocus
            required
            className="title-input"
            value={draft.title}
            onChange={(event) => setDraft({ ...draft, title: event.target.value })}
            aria-label="Edit title"
          />
          <TaskFields
            due={draft.due}
            priority={draft.priority}
            onDueChange={(due) => setDraft({ ...draft, due })}
            onPriorityChange={(priority) => setDraft({ ...draft, priority })}
          />
          <button type="submit" className="primary">
            Save
          </button>
          <button type="button" onClick={() => setDraft(null)}>
            Cancel
          </button>
        </form>
      </li>
    )
  }

  const { title, due, priority } = task

  return (
    <li
      className={`task ${task.done ? 'is-done' : ''}`}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', task.id)
        event.dataTransfer.effectAllowed = 'move'
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onUpdate(task.id, { done: !task.done })}
        />
        <span className="task-title" dir="auto">
          {title}
        </span>
      </label>
      <span className="task-meta">
        {showDate && <span>{formatDate(due, { month: 'short', day: 'numeric' })}</span>}
        <span className="task-priority">
          <span className={`block ${priority}`} />
          <span className="visually-hidden">Priority: </span>
          {priority}
        </span>
      </span>
      <span className="task-actions">
        <button
          type="button"
          aria-label={`Edit ${title}`}
          onClick={() => setDraft({ title, due, priority })}
        >
          Edit
        </button>
        <button type="button" aria-label={`Delete ${title}`} onClick={() => onRemove(task)}>
          Delete
        </button>
      </span>
    </li>
  )
}
