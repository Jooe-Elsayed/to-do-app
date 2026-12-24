// Storage can be blocked, full or hold broken data. The app keeps working
// without it, so every access is guarded.

export function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved === null ? fallback : JSON.parse(saved)
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Changes stay in memory for this visit
  }
}
