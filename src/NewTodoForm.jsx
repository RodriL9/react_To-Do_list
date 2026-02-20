import { useState } from "react"

export function NewTodoForm({ onSubmit }) {
  const [newItem, setNewItem] = useState("")
  const [time, setTime] = useState("")
  const [category, setCategory] = useState("Schedule")

  function handleSubmit(e) {
    e.preventDefault()
    if (newItem === "") return

    onSubmit(newItem, time, category)

    setNewItem("")
    setTime("")
  }

  return (
    <form onSubmit={handleSubmit} className="new-item-form">
      <div className="form-row">
        <input
          value={newItem}
          onChange={e => setNewItem(e.target.value)}
          type="text"
          placeholder="New Mission..."
        />
        <input 
          type="time" 
          value={time} 
          onChange={e => setTime(e.target.value)} 
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="Schedule">Schedule</option>
          <option value="Course">Course</option>
        </select>
        <button className="btn-add">Add to Plan</button>
      </div>
    </form>
  )
}