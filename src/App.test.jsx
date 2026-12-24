import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

const task = (id, title, due, extra) => ({
  id,
  title,
  due,
  priority: 'medium',
  done: false,
  ...extra,
})

function seed(tasks) {
  localStorage.setItem('sevenday.tasks', JSON.stringify(tasks))
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 30, 10) })
  localStorage.clear()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

test('shows sample tasks on the first visit only', () => {
  const { unmount } = render(<App />)
  expect(screen.getByText('Renew passport')).toBeTruthy()
  unmount()

  seed([])
  render(<App />)
  expect(screen.getByText(/Your week is clear/)).toBeTruthy()
})

test('adds a task to the selected day and keeps it after a reload', async () => {
  seed([])
  const user = userEvent.setup()
  const { unmount } = render(<App />)

  await user.click(screen.getByRole('button', { name: 'Friday, January 1, 0 open' }))
  await user.type(screen.getByLabelText('Task title'), 'Call Sam{Enter}')
  unmount()

  render(<App />)
  const friday = screen.getByRole('region', { name: 'Friday' })
  expect(within(friday).getByText('Call Sam')).toBeTruthy()
})

test('ignores a blank title', async () => {
  seed([])
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Task title'), '   {Enter}')
  expect(screen.queryAllByRole('listitem')).toHaveLength(0)
})

test('edits a task, and Escape cancels', async () => {
  seed([task('a', 'Draft', '2026-12-30')])
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'Edit Draft' }))
  await user.type(screen.getByLabelText('Edit title'), ' nope{Escape}')
  expect(screen.getByText('Draft')).toBeTruthy()

  await user.click(screen.getByRole('button', { name: 'Edit Draft' }))
  await user.type(screen.getByLabelText('Edit title'), ' two{Enter}')
  expect(screen.getByText('Draft two')).toBeTruthy()
})

test('deletes a task and undoes it', async () => {
  seed([task('a', 'Draft', '2026-12-30')])
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'Delete Draft' }))
  expect(screen.queryByText('Draft')).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Undo' }))
  expect(screen.getByText('Draft')).toBeTruthy()
})

test('filters by status and search', async () => {
  seed([
    task('a', 'Write tests', '2026-12-30'),
    task('b', 'Ship it', '', { done: true }),
  ])
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'Completed' }))
  expect(screen.queryByText('Write tests')).toBeNull()
  await user.type(screen.getByLabelText('Search tasks'), 'zzz')
  await user.click(screen.getByRole('button', { name: 'Show all tasks' }))
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
})

test('dropping a task on a day reschedules it', () => {
  seed([task('a', 'Late report', '2026-12-28')])
  render(<App />)
  expect(screen.getByRole('region', { name: 'Overdue' })).toBeTruthy()

  fireEvent.drop(screen.getByRole('button', { name: /^Tomorrow/ }), {
    dataTransfer: { getData: () => 'a' },
  })
  const tomorrow = screen.getByRole('region', { name: 'Tomorrow' })
  expect(within(tomorrow).getByText('Late report')).toBeTruthy()
})
