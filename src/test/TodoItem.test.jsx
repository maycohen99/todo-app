import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoItem from '../components/TodoItem'

describe('TodoItem Component', () => {
  const mockTodo = {
    id: 1,
    text: 'משימת בדיקה',
    completed: false
  }

  it('renders todo text and controls', () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByText('משימת בדיקה')).toBeInTheDocument()
    expect(screen.getByRole('checkbox')).toBeInTheDocument()
    expect(screen.getByTitle('ערוך משימה')).toBeInTheDocument()
    expect(screen.getByTitle('מחק משימה')).toBeInTheDocument()
  })

  it('calls onToggle when checkbox is clicked', async () => {
    const mockToggle = vi.fn()
    const user = userEvent.setup()

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockToggle}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    const checkbox = screen.getByRole('checkbox')
    await user.click(checkbox)

    expect(mockToggle).toHaveBeenCalledWith(mockTodo.id)
  })

  it('calls onDelete when delete button is clicked', async () => {
    const mockDelete = vi.fn()
    const user = userEvent.setup()

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={mockDelete}
      />
    )

    const deleteButton = screen.getByTitle('מחק משימה')
    await user.click(deleteButton)

    expect(mockDelete).toHaveBeenCalledWith(mockTodo.id)
  })

  it('enters edit mode when edit button is clicked', async () => {
    const user = userEvent.setup()

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    const editButton = screen.getByTitle('ערוך משימה')
    await user.click(editButton)

    // בדיקה שהאינפוט של העריכה מופיע
    expect(screen.getByDisplayValue('משימת בדיקה')).toBeInTheDocument()
    expect(screen.getByText(/שמור/i)).toBeInTheDocument()
    expect(screen.getByText(/ביטול/i)).toBeInTheDocument()
  })

  it('calls onEdit with new text when save button is clicked', async () => {
    const mockEdit = vi.fn()
    const user = userEvent.setup()

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={vi.fn()}
        onEdit={mockEdit}
        onDelete={vi.fn()}
      />
    )

    // כניסה למצב עריכה
    await user.click(screen.getByTitle('ערוך משימה'))

    // עריכת הטקסט
    const editInput = screen.getByDisplayValue('משימת בדיקה')
    await user.clear(editInput)
    await user.type(editInput, 'משימה מעודכנת')

    // שמירה
    await user.click(screen.getByText(/שמור/i))

    expect(mockEdit).toHaveBeenCalledWith(mockTodo.id, 'משימה מעודכנת')
  })

  it('cancels edit mode without saving when cancel button is clicked', async () => {
    const mockEdit = vi.fn()
    const user = userEvent.setup()

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={vi.fn()}
        onEdit={mockEdit}
        onDelete={vi.fn()}
      />
    )

    // כניסה למצב עריכה
    await user.click(screen.getByTitle('ערוך משימה'))

    // שינוי הטקסט
    const editInput = screen.getByDisplayValue('משימת בדיקה')
    await user.clear(editInput)
    await user.type(editInput, 'טקסט זמני')

    // ביטול
    await user.click(screen.getByText(/ביטול/i))

    // בדיקה שהטקסט המקורי חזר
    expect(screen.getByText('משימת בדיקה')).toBeInTheDocument()
    expect(mockEdit).not.toHaveBeenCalled()
  })

  it('applies completed class when todo is completed', () => {
    const completedTodo = { ...mockTodo, completed: true }

    const { container } = render(
      <TodoItem
        todo={completedTodo}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    const todoItem = container.querySelector('.todo-item')
    expect(todoItem).toHaveClass('completed')
  })

  it('does not save edit if text is empty', async () => {
    const mockEdit = vi.fn()
    const user = userEvent.setup()

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={vi.fn()}
        onEdit={mockEdit}
        onDelete={vi.fn()}
      />
    )

    // כניסה למצב עריכה
    await user.click(screen.getByTitle('ערוך משימה'))

    // מחיקת הטקסט
    const editInput = screen.getByDisplayValue('משימת בדיקה')
    await user.clear(editInput)

    // ניסיון שמירה
    await user.click(screen.getByText(/שמור/i))

    expect(mockEdit).not.toHaveBeenCalled()
  })

  it('saves edit when Enter key is pressed', async () => {
    const mockEdit = vi.fn()
    const user = userEvent.setup()

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={vi.fn()}
        onEdit={mockEdit}
        onDelete={vi.fn()}
      />
    )

    // כניסה למצב עריכה
    await user.click(screen.getByTitle('ערוך משימה'))

    // עריכה ולחיצה על Enter
    const editInput = screen.getByDisplayValue('משימת בדיקה')
    await user.clear(editInput)
    await user.type(editInput, 'טקסט חדש{Enter}')

    expect(mockEdit).toHaveBeenCalledWith(mockTodo.id, 'טקסט חדש')
  })

  it('cancels edit when Escape key is pressed', async () => {
    const mockEdit = vi.fn()
    const user = userEvent.setup()

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={vi.fn()}
        onEdit={mockEdit}
        onDelete={vi.fn()}
      />
    )

    // כניסה למצב עריכה
    await user.click(screen.getByTitle('ערוך משימה'))

    // לחיצה על Escape
    const editInput = screen.getByDisplayValue('משימת בדיקה')
    await user.type(editInput, '{Escape}')

    expect(screen.getByText('משימת בדיקה')).toBeInTheDocument()
    expect(mockEdit).not.toHaveBeenCalled()
  })
})
