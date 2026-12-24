// Due dates are stored as local 'YYYY-MM-DD' strings. They sort and compare
// correctly as text, and never shift a day because of time zones.

export function toKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function fromKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(key, amount) {
  const date = fromKey(key)
  date.setDate(date.getDate() + amount)
  return toKey(date)
}

export function getWeek(today) {
  return Array.from({ length: 7 }, (_, index) => addDays(today, index))
}

export function formatDate(key, options) {
  return new Intl.DateTimeFormat('en-US', options).format(fromKey(key))
}

export function dayLabel(key, today) {
  if (key === today) return 'Today'
  if (key === addDays(today, 1)) return 'Tomorrow'
  return formatDate(key, { weekday: 'long' })
}
