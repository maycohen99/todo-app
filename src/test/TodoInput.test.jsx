import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoInput from '../components/TodoInput'

describe('TodoInput Component', () => {
  it('renders input field and button', () => {
    render(<TodoInput onAddTodo={vi.fn()} />)
    
    expect(screen.getByPlaceholderText(/מה צריך לעשות היום/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /הוסף/i })).toBeInTheDocument()
  })

  it('calls onAddTodo with input value when form is submitted', async () => {
    const mockAddTodo = vi.fn()
    const user = userEvent.setup()
    
    render(<TodoInput onAddTodo={mockAddTodo} />)
    
    const input = screen.getByPlaceholderText(/מה צריך לעשות היום/i)
    const button = screen.getByRole('button', { name: /הוסף/i })
    
    // הקלדת טקסט
    await user.type(input, 'משימה חדשה')
    
    // לחיצה על כפתור
    await user.click(button)
    
    expect(mockAddTodo).toHaveBeenCalledWith('משימה חדשה')
    expect(mockAddTodo).toHaveBeenCalledTimes(1)
  })

  it('clears input after submission', async () => {
    const mockAddTodo = vi.fn()
    const user = userEvent.setup()
    
    render(<TodoInput onAddTodo={mockAddTodo} />)
    
    const input = screen.getByPlaceholderText(/מה צריך לעשות היום/i)
    
    await user.type(input, 'משימה לבדיקה')
    await user.click(screen.getByRole('button', { name: /הוסף/i }))
    
    expect(input.value).toBe('')
  })

  it('does not call onAddTodo with empty or whitespace-only input', async () => {
    const mockAddTodo = vi.fn()
    const user = userEvent.setup()
    
    render(<TodoInput onAddTodo={mockAddTodo} />)
    
    const button = screen.getByRole('button', { name: /הוסף/i })
    
    // לחיצה ללא טקסט
    await user.click(button)
    expect(mockAddTodo).not.toHaveBeenCalled()
    
    // הקלדת רווחים בלבד
    const input = screen.getByPlaceholderText(/מה צריך לעשות היום/i)
    await user.type(input, '   ')
    await user.click(button)
    
    expect(mockAddTodo).not.toHaveBeenCalled()
  })

  it('disables button when input is empty', () => {
    render(<TodoInput onAddTodo={vi.fn()} />)
    
    const button = screen.getByRole('button', { name: /הוסף/i })
    expect(button).toBeDisabled()
  })

  it('enables button when input has text', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAddTodo={vi.fn()} />)
    
    const input = screen.getByPlaceholderText(/מה צריך לעשות היום/i)
    const button = screen.getByRole('button', { name: /הוסף/i })
    
    await user.type(input, 'טקסט')
    
    expect(button).not.toBeDisabled()
  })

  it('submits form on Enter key', async () => {
    const mockAddTodo = vi.fn()
    const user = userEvent.setup()
    
    render(<TodoInput onAddTodo={mockAddTodo} />)
    
    const input = screen.getByPlaceholderText(/מה צריך לעשות היום/i)
    
    await user.type(input, 'משימה עם Enter{Enter}')
    
    expect(mockAddTodo).toHaveBeenCalledWith('משימה עם Enter')
  })
})
