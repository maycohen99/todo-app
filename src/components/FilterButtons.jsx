import './FilterButtons.css'

function FilterButtons({ currentFilter, onFilterChange, hasCompletedTodos, onClearCompleted }) {
  const filters = [
    { value: 'all', label: 'הכל' },
    { value: 'active', label: 'פעילות' },
    { value: 'completed', label: 'הושלמו' }
  ]

  return (
    <div className="filter-container">
      <div className="filter-buttons">
        {filters.map(filter => (
          <button
            key={filter.value}
            className={`filter-button ${currentFilter === filter.value ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      
      {hasCompletedTodos && (
        <button
          className="clear-completed-button"
          onClick={onClearCompleted}
          title="מחק את כל המשימות שהושלמו"
        >
          🧹 נקה משימות שהושלמו
        </button>
      )}
    </div>
  )
}

export default FilterButtons
