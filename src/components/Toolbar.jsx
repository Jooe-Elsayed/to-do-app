const STATUSES = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Open' },
  { id: 'completed', label: 'Completed' },
]

export default function Toolbar({ status, search, onStatusChange, onSearchChange }) {
  return (
    <div className="toolbar">
      <div className="statuses" role="group" aria-label="Filter by status">
        {STATUSES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={status === id}
            onClick={() => onStatusChange(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search tasks"
        aria-label="Search tasks"
      />
    </div>
  )
}
