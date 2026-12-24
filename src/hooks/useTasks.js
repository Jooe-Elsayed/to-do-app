import { useEffect, useReducer } from 'react'
import { readStorage, writeStorage } from '../lib/storage'
import { createSampleTasks, tasksReducer } from '../lib/tasks'

const STORAGE_KEY = 'sevenday.tasks'

function loadTasks(today) {
  const saved = readStorage(STORAGE_KEY, null)
  return Array.isArray(saved) ? saved : createSampleTasks(today)
}

export function useTasks(today) {
  const [tasks, dispatch] = useReducer(tasksReducer, today, loadTasks)

  useEffect(() => writeStorage(STORAGE_KEY, tasks), [tasks])

  return [tasks, dispatch]
}
