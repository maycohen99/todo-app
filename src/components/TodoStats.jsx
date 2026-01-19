import './TodoStats.css'

function TodoStats({ activeCount, totalCount }) {
  return (
    <div className="todo-stats">
      <div className="stat-item">
        <span className="stat-number">{activeCount}</span>
        <span className="stat-label">משימות פעילות</span>
      </div>
      <div className="stat-divider">|</div>
      <div className="stat-item">
        <span className="stat-number">{totalCount}</span>
        <span className="stat-label">סה״כ משימות</span>
      </div>
    </div>
  )
}

export default TodoStats
