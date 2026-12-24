import { useState } from 'react'
import { dayLabel, formatDate, getWeek } from '../lib/dates'
import { sortTasks } from '../lib/tasks'

const MAX_BLOCKS = 5

export default function WeekStrip({ tasks, today, selectedDay, onSelect, onDropTask }) {
  return (
    <div className="week" role="group" aria-label="Next seven days">
      {getWeek(today).map((day) => (
        <Day
          key={day}
          day={day}
          today={today}
          tasks={sortTasks(tasks.filter((task) => task.due === day))}
          isSelected={day === selectedDay}
          onSelect={onSelect}
          onDropTask={onDropTask}
        />
      ))}
    </div>
  )
}

function Day({ day, today, tasks, isSelected, onSelect, onDropTask }) {
  const [isDropTarget, setIsDropTarget] = useState(false)
  const openCount = tasks.filter((task) => !task.done).length
  const hiddenCount = tasks.length - MAX_BLOCKS

  function handleDrop(event) {
    event.preventDefault()
    setIsDropTarget(false)
    onDropTask(event.dataTransfer.getData('text/plain'), day)
  }

  const classes = ['day']
  if (day === today) classes.push('is-today')
  if (isDropTarget) classes.push('is-drop-target')

  return (
    <button
      type="button"
      className={classes.join(' ')}
      aria-pressed={isSelected}
      aria-label={`${dayLabel(day, today)}, ${formatDate(day, { month: 'long', day: 'numeric' })}, ${openCount} open`}
      onClick={() => onSelect(isSelected ? null : day)}
      onDragOver={(event) => {
        event.preventDefault()
        setIsDropTarget(true)
      }}
      onDragLeave={() => setIsDropTarget(false)}
      onDrop={handleDrop}
    >
      <span className="day-blocks">
        {hiddenCount > 0 && <span className="day-more">+{hiddenCount}</span>}
        {tasks.slice(0, MAX_BLOCKS).map((task) => (
          <span
            key={task.id}
            className={`block ${task.priority} ${task.done ? 'is-done' : ''}`}
          />
        ))}
      </span>
      <span className="day-number">{formatDate(day, { day: 'numeric' })}</span>
      <span className="day-name">{formatDate(day, { weekday: 'short' })}</span>
    </button>
  )
}
