import { useEffect, useState } from 'react'
import { toKey } from '../lib/dates'

// Keeps "today" correct when the tab stays open past midnight
export function useToday() {
  const [today, setToday] = useState(() => toKey(new Date()))

  useEffect(() => {
    const refresh = () => setToday(toKey(new Date()))
    const timer = setInterval(refresh, 60_000)
    window.addEventListener('focus', refresh)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  return today
}
