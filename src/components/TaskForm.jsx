import { useState } from 'react'
import TaskFields from './TaskFields'

export default function TaskForm({ defaultDue, onAdd }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  // null means "follow the selected day" until the user picks a date
  const [pickedDue, setPickedDue] = useState(null)
  const due = pickedDue ?? defaultDue

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd({ title: trimmed, due, priority })
    setTitle('')
    setPriority('medium')
    setPickedDue(null)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="title-input"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs doing?"
        aria-label="Task title"
      />
      <TaskFields
        due={due}
        priority={priority}
        onDueChange={setPickedDue}
        onPriorityChange={setPriority}
      />
      <button type="submit" className="primary">
        Add task
      </button>
    </form>
  )
}
