export function TodoItem({ completed, id, title, time, toggleTodo, deleteTodo }) {
  
  // Converts 24h (13:00) to 12h (1:00 PM)
  function formatTime(timeString) {
    if (!timeString) return "No Time"
    let [hours, minutes] = timeString.split(':')
    const ampm = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12 || 12
    return `${hours}:${minutes} ${ampm}`
  }

  return (
    <li className="item-card">
      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={e => toggleTodo(id, e.target.checked)}
        />
        <div className="item-content">
          <span className="item-time">{formatTime(time)}</span>
          <span className="item-text">{title}</span>
        </div>
      </label>
      <button onClick={() => deleteTodo(id)} className="btn-delete">
        &times;
      </button>
    </li>
  )
}