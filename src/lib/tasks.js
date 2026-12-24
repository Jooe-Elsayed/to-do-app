import { addDays, dayLabel, getWeek } from './dates'

export const PRIORITIES = [
  { id: 'high', label: 'High' },
  { id: 'medium', label: 'Medium' },
  { id: 'low', label: 'Low' },
]

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }

export function createTask({ title, due, priority }) {
  return { id: crypto.randomUUID(), title, due, priority, done: false }
}

export function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added':
      return [...tasks, action.task]
    case 'updated':
      return tasks.map((task) =>
        task.id === action.id ? { ...task, ...action.changes } : task,
      )
    case 'removed':
      return tasks.filter((task) => !action.ids.includes(task.id))
    case 'restored':
      return [...tasks, ...action.tasks]
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

// Open tasks first, then by priority
export function sortTasks(tasks) {
  return tasks.toSorted(
    (a, b) =>
      a.done - b.done || PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority],
  )
}

export function filterTasks(tasks, { status, search, day }) {
  const query = search.trim().toLowerCase()
  return tasks.filter(
    (task) =>
      (status === 'all' || task.done === (status === 'completed')) &&
      (!day || task.due === day) &&
      task.title.toLowerCase().includes(query),
  )
}

export function groupTasks(tasks, today) {
  const week = getWeek(today)
  const lastDay = week.at(-1)
  const isPast = (task) => task.due !== '' && task.due < today

  const groups = [
    {
      id: 'overdue',
      label: 'Overdue',
      showDate: true,
      tasks: tasks.filter((task) => isPast(task) && !task.done),
    },
    ...week.map((day) => ({
      id: day,
      label: dayLabel(day, today),
      showDate: false,
      tasks: tasks.filter((task) => task.due === day),
    })),
    {
      id: 'later',
      label: 'Later',
      showDate: true,
      tasks: tasks.filter((task) => task.due > lastDay),
    },
    {
      id: 'undated',
      label: 'No date',
      showDate: false,
      tasks: tasks.filter((task) => task.due === ''),
    },
    {
      id: 'earlier',
      label: 'Completed earlier',
      showDate: true,
      tasks: tasks.filter((task) => isPast(task) && task.done),
    },
  ]

  return groups
    .filter((group) => group.tasks.length > 0)
    .map((group) => ({ ...group, tasks: sortTasks(group.tasks) }))
}

// Shown on the first visit, so the planner isn't blank
export function createSampleTasks(today) {
  const sample = (title, offset, priority, done = false) => ({
    ...createTask({
      title,
      due: offset === null ? '' : addDays(today, offset),
      priority,
    }),
    done,
  })

  return [
    sample('Renew passport', -2, 'high'),
    sample('Send project proposal to Lina', 0, 'high'),
    sample('Review pull request for the login page', 0, 'medium'),
    sample('Water the plants', 0, 'low', true),
    sample('Book dentist appointment', 1, 'medium'),
    sample('Prepare slides for the design review', 2, 'high'),
    sample('Buy groceries', 2, 'low'),
    sample('Design review with the mobile team', 3, 'high'),
    sample('Update portfolio case study', 3, 'medium'),
    sample('Pay internet bill', 3, 'medium'),
    sample('Call grandparents', 5, 'medium'),
    sample('Plan the spring trip', null, 'low'),
  ]
}
