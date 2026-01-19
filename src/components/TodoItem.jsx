import { useState } from 'react'
import './TodoItem.css'

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    const trimmedText = editText.trim()
    
    // אם הטקסט ריק, לא שומרים
    if (trimmedText === '') {
      setEditText(todo.text)
      setIsEditing(false)
      return
    }

    // שמירת השינויים
    onEdit(todo.id, trimmedText)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          id={`todo-${todo.id}`}
        />
        
        {isEditing ? (
          <div className="edit-container">
            <input
              type="text"
              className="edit-input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            <div className="edit-actions">
              <button 
                className="save-button"
                onClick={handleEdit}
                disabled={editText.trim() === ''}
              >
                💾 שמור
              </button>
              <button 
                className="cancel-button"
                onClick={handleCancel}
              >
                ✖️ ביטול
              </button>
            </div>
          </div>
        ) : (
          <>
            <label htmlFor={`todo-${todo.id}`} className="todo-text">
              {todo.text}
            </label>
            
            <div className="todo-actions">
              <button
                className="edit-button"
                onClick={() => setIsEditing(true)}
                title="ערוך משימה"
              >
                ✏️
              </button>
              <button
                className="delete-button"
                onClick={() => onDelete(todo.id)}
                title="מחק משימה"
              >
                🗑️
              </button>
            </div>
          </>
        )}
      </div>
    </li>
  )
}

export default TodoItem
