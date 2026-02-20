import { useEffect, useState } from "react"
import { NewTodoForm } from "./NewTodoForm"
import { TodoList } from "./TodoList"
import "./styles.css"

export default function App() {
  const [todos, setTodos] = useState(() => {
    const localValue = localStorage.getItem("ITEMS")
    if (localValue == null) return []
    return JSON.parse(localValue)
  })

  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(todos))
  }, [todos])

  function addTodo(title, time, category) {
    setTodos(currentTodos => {
      const updated = [
        ...currentTodos,
        { id: crypto.randomUUID(), title, time, category, completed: false },
      ]
      // Sorts by time automatically
      return updated.sort((a, b) => (a.time > b.time ? 1 : -1))
    })
  }

  function toggleTodo(id, completed) {
    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id === id) return { ...todo, completed }
        return todo
      })
    })
  }

  function deleteTodo(id) {
    setTodos(currentTodos => currentTodos.filter(todo => todo.id !== id))
  }

  return (
    <div className="app-container">
      <header className="glass-header">
        <h1>Rodrigo Leites-Mena's Workspace</h1>
        <p className="subtitle">Daily Power Planner</p>
      </header>

      <NewTodoForm onSubmit={addTodo} />

      <div className="lists-grid">
        <section className="list-section">
          <h2>📅 Daily Schedule</h2>
          <TodoList 
            todos={todos.filter(t => t.category === "Schedule")} 
            toggleTodo={toggleTodo} 
            deleteTodo={deleteTodo} 
          />
        </section>

        <section className="list-section">
          <h2>🎓 Coursework</h2>
          <TodoList 
            todos={todos.filter(t => t.category === "Course")} 
            toggleTodo={toggleTodo} 
            deleteTodo={deleteTodo} 
          />
        </section>
      </div>
    </div>
  )
}