import { useCallback, useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskItem from './components/TaskItem'
import Toolbar from './components/Toolbar'
import UndoToast from './components/UndoToast'
import WeekStrip from './components/WeekStrip'
import { useTasks } from './hooks/useTasks'
import { useTheme } from './hooks/useTheme'
import { useToday } from './hooks/useToday'
import { formatDate, getWeek } from './lib/dates'
import { createTask, filterTasks, groupTasks } from './lib/tasks'

function summarize(tasks, today) {
  const open = tasks.filter((task) => !task.done)
  const dueToday = open.filter((task) => task.due === today).length
  const overdue = open.filter((task) => task.due !== '' && task.due < today).length

  const todayText = dueToday === 0 ? 'Nothing left for today' : `${dueToday} left for today`
  return overdue === 0 ? `${todayText}.` : `${todayText}, ${overdue} overdue.`
}

export default function App() {
  const today = useToday()
  const [theme, toggleTheme] = useTheme()
  const [tasks, dispatch] = useTasks(today)
  const [pickedDay, setPickedDay] = useState(null)
  const [status, setStatus] = useState('all')
  const [search, setSearch] = useState('')
  const [removed, setRemoved] = useState(null)

  // A picked day drops out of the strip once it has passed
  const selectedDay = getWeek(today).includes(pickedDay) ? pickedDay : null
  const groups = groupTasks(filterTasks(tasks, { status, search, day: selectedDay }), today)
  const completed = tasks.filter((task) => task.done)
  const isFiltered = status !== 'all' || search.trim() !== '' || selectedDay !== null

  const dismissToast = useCallback(() => setRemoved(null), [])

  function showAll() {
    setStatus('all')
    setSearch('')
    setPickedDay(null)
  }

  function addTask(values) {
    dispatch({ type: 'added', task: createTask(values) })
    // Make sure the new task is visible
    if (status === 'completed') setStatus('all')
    if (values.due !== selectedDay) setPickedDay(null)
    setSearch('')
  }

  function updateTask(id, changes) {
    dispatch({ type: 'updated', id, changes })
  }

  function removeTasks(tasksToRemove) {
    dispatch({ type: 'removed', ids: tasksToRemove.map((task) => task.id) })
    setRemoved(tasksToRemove)
  }

  function undoRemove() {
    dispatch({ type: 'restored', tasks: removed })
    setRemoved(null)
  }

  return (
    <>
      <header className="planner">
        <div className="container">
          <div className="topbar">
            <span className="wordmark">Sevenday</span>
            <button type="button" onClick={toggleTheme}>
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
          <h1>{formatDate(today, { weekday: 'long', month: 'long', day: 'numeric' })}</h1>
          <p className="summary">{summarize(tasks, today)}</p>
          <WeekStrip
            tasks={tasks}
            today={today}
            selectedDay={selectedDay}
            onSelect={setPickedDay}
            onDropTask={(id, due) => updateTask(id, { due })}
          />
        </div>
      </header>

      <main className="container">
        <TaskForm defaultDue={selectedDay ?? today} onAdd={addTask} />
        <Toolbar
          status={status}
          search={search}
          onStatusChange={setStatus}
          onSearchChange={setSearch}
        />

        {groups.map((group) => (
          <section
            key={group.id}
            className={`group ${group.id === 'overdue' ? 'is-overdue' : ''}`}
            aria-labelledby={`group-${group.id}`}
          >
            <h2 id={`group-${group.id}`}>{group.label}</h2>
            <ul>
              {group.tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  showDate={group.showDate}
                  onUpdate={updateTask}
                  onRemove={(item) => removeTasks([item])}
                />
              ))}
            </ul>
          </section>
        ))}

        {groups.length === 0 && (
          <div className="empty">
            <p>
              {isFiltered
                ? 'No tasks match this view.'
                : 'Your week is clear. Add a task above to start planning.'}
            </p>
            {isFiltered && (
              <button type="button" onClick={showAll}>
                Show all tasks
              </button>
            )}
          </div>
        )}

        {groups.length > 0 && (
          <footer>
            <p>Drag a task onto a day to reschedule it.</p>
            {completed.length > 0 && (
              <button type="button" onClick={() => removeTasks(completed)}>
                Delete completed ({completed.length})
              </button>
            )}
          </footer>
        )}
      </main>

      <UndoToast removed={removed} onUndo={undoRemove} onDismiss={dismissToast} />
    </>
  )
}
