function ActionList({ actions, onToggle, onDelete }) {
  if (actions.length === 0) {
    return <p className="empty-state">No actions yet for this workflow.</p>
  }

  return (
    <ul className="workflow-list">
      {actions.map((action) => (
        <li className="workflow-item" key={action._id}>
          <label className="action-label">
            <input
              type="checkbox"
              checked={action.completed}
              onChange={() => onToggle(action)}
            />
            <span className={action.completed ? 'completed' : ''}>
              {action.title}
            </span>
          </label>
          <button
            className="delete-button"
            type="button"
            onClick={() => onDelete(action._id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ActionList