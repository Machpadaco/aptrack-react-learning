function WorkflowList({ workflows, selectedId, onSelect, onDelete }) {
  if (workflows.length === 0) {
    return <p className="empty-state">No workflows yet. Add your first workflow.</p>
  }

  return (
    <ul className="workflow-list">
      {workflows.map((workflow) => (
        <li
          className={
            workflow._id === selectedId
              ? 'workflow-item selected'
              : 'workflow-item'
          }
          key={workflow._id}
        >
          <button
            className="workflow-title"
            type="button"
            onClick={() => onSelect(workflow)}
          >
            {workflow.title}
          </button>
          <button
            className="delete-button"
            type="button"
            onClick={() => onDelete(workflow._id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}

export default WorkflowList