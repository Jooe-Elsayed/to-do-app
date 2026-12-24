import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../lib/storage'

const STORAGE_KEY = 'sevenday.theme'

function loadTheme() {
  const saved = readStorage(STORAGE_KEY, null)
  if (saved === 'light' || saved === 'dark') return saved
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(loadTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    writeStorage(STORAGE_KEY, next)
  }

  return [theme, toggleTheme]
}
