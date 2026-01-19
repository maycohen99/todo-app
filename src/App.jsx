import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import FilterButtons from './components/FilterButtons'
import TodoStats from './components/TodoStats'
import './App.css'

function App() {
  // טעינת משימות מ-LocalStorage בעת אתחול האפליקציה
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })

  const [filter, setFilter] = useState('all')

  // שמירת משימות ב-LocalStorage בכל פעם שהן משתנות
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // הוספת משימה חדשה
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now() + Math.random(), // מזהה ייחודי
      text: text,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos([...todos, newTodo])
  }

  // החלפת סטטוס משימה (הושלמה/לא הושלמה)
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // עריכת משימה
  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ))
  }

  // מחיקת משימה
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // מחיקת כל המשימות שהושלמו (בונוס)
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  // סינון משימות לפי הפילטר הנוכחי
  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed)
      case 'completed':
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }

  // חישוב מספר המשימות הפעילות
  const activeTodosCount = todos.filter(todo => !todo.completed).length
  const completedTodosCount = todos.filter(todo => todo.completed).length

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>📝 מנהל המשימות שלי</h1>
          <TodoStats 
            activeCount={activeTodosCount} 
            totalCount={todos.length}
          />
        </header>

        <TodoInput onAddTodo={addTodo} />

        <FilterButtons
          currentFilter={filter}
          onFilterChange={setFilter}
          hasCompletedTodos={completedTodosCount > 0}
          onClearCompleted={clearCompleted}
        />

        <TodoList
          todos={getFilteredTodos()}
          onToggleTodo={toggleTodo}
          onEditTodo={editTodo}
          onDeleteTodo={deleteTodo}
        />

        {todos.length === 0 && (
          <div className="empty-state">
            <p>🎯 אין משימות עדיין</p>
            <p className="empty-state-subtitle">הוסף משימה חדשה כדי להתחיל!</p>
          </div>
        )}

        {todos.length > 0 && getFilteredTodos().length === 0 && (
          <div className="empty-state">
            <p>✨ אין משימות בקטגוריה זו</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
