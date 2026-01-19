import { useState } from 'react'
import './TodoInput.css'

function TodoInput({ onAddTodo }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // וידוא שהטקסט לא ריק
    const trimmedValue = inputValue.trim()
    if (trimmedValue === '') {
      return
    }

    // הוספת המשימה
    onAddTodo(trimmedValue)
    
    // ניקוי השדה
    setInputValue('')
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="מה צריך לעשות היום? ✍️"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        autoFocus
      />
      <button 
        type="submit" 
        className="add-button"
        disabled={inputValue.trim() === ''}
      >
        הוסף
      </button>
    </form>
  )
}

export default TodoInput
