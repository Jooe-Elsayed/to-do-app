import { useEffect } from 'react'

const VISIBLE_MS = 7000

export default function UndoToast({ removed, onUndo, onDismiss }) {
  useEffect(() => {
    if (!removed) return
    const timer = setTimeout(onDismiss, VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [removed, onDismiss])

  // The live region stays mounted so screen readers announce what appears in it
  return (
    <div className="toast-region" role="status">
      {removed && (
        <div className="toast">
          <span>
            {removed.length === 1 ? 'Task deleted' : `${removed.length} tasks deleted`}
          </span>
          <button type="button" onClick={onUndo}>
            Undo
          </button>
        </div>
      )}
    </div>
  )
}
