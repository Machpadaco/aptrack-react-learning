import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header.jsx'
import WorkflowList from '../components/WorkflowList.jsx'
import ActionList from '../components/ActionList.jsx'
import {
  createAction,
  createWorkflow,
  deleteAction,
  deleteWorkflow,
  getActions,
  getMe,
  getWorkflows,
  logoutUser,
  updateAction,
} from '../services/api.js'

function Dashboard() {
  const [user, setUser] = useState(null)
  const [workflows, setWorkflows] = useState([])
  const [selectedWorkflow, setSelectedWorkflow] = useState(null)
  const [actions, setActions] = useState([])
  const [newWorkflow, setNewWorkflow] = useState('')
  const [newAction, setNewAction] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    async function loadDashboard() {
      try {
        const currentUser = await getMe()
        setUser(currentUser)

        const workflowData = await getWorkflows()
        setWorkflows(workflowData)

        if (workflowData.length > 0) {
          setSelectedWorkflow(workflowData[0])
        }
      } catch (err) {
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [navigate])

  useEffect(() => {
    async function loadActions() {
      if (!selectedWorkflow) {
        setActions([])
        return
      }

      try {
        const actionData = await getActions(selectedWorkflow._id)
        setActions(actionData)
      } catch (err) {
        setError(err.message)
      }
    }

    loadActions()
  }, [selectedWorkflow])

  async function addWorkflow(event) {
    event.preventDefault()

    const title = newWorkflow.trim()
    if (!title) return

    try {
      setError('')
      const createdWorkflow = await createWorkflow(title)
      setWorkflows([createdWorkflow, ...workflows])
      setSelectedWorkflow(createdWorkflow)
      setNewWorkflow('')
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDeleteWorkflow(idToDelete) {
    try {
      setError('')
      await deleteWorkflow(idToDelete)

      const remainingWorkflows = workflows.filter(
        (workflow) => workflow._id !== idToDelete
      )
      setWorkflows(remainingWorkflows)

      if (selectedWorkflow && selectedWorkflow._id === idToDelete) {
        setSelectedWorkflow(remainingWorkflows[0] || null)
      }
    } catch (err) {
      setError(err.message)
    }
  }

  async function addAction(event) {
    event.preventDefault()

    const title = newAction.trim()
    if (!title || !selectedWorkflow) return

    try {
      setError('')
      const createdAction = await createAction(selectedWorkflow._id, title)
      setActions([...actions, createdAction])
      setNewAction('')
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleToggleAction(action) {
    try {
      setError('')
      const updatedAction = await updateAction(
        selectedWorkflow._id,
        action._id,
        { completed: !action.completed }
      )

      setActions(
        actions.map((item) =>
          item._id === updatedAction._id ? updatedAction : item
        )
      )
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDeleteAction(actionId) {
    try {
      setError('')
      await deleteAction(selectedWorkflow._id, actionId)
      setActions(actions.filter((action) => action._id !== actionId))
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleLogout() {
    await logoutUser()
    navigate('/login')
  }

  if (loading) {
    return (
      <main>
        <p>Loading dashboard...</p>
      </main>
    )
  }

  return (
    <main>
      <Header
        title="APTrack Workflow Manager"
        subtitle={
          user
            ? 'Welcome, ' + user.name
            : 'Learning React from scratch, one component at a time.'
        }
      />

      <p className="workflow-count">{workflows.length} workflows</p>

      <form className="workflow-form" onSubmit={addWorkflow}>
        <input
          value={newWorkflow}
          onChange={(event) => setNewWorkflow(event.target.value)}
          placeholder="New workflow name"
        />
        <button className="primary-button" type="submit">
          Add workflow
        </button>
      </form>

      {error && <p className="form-error">{error}</p>}

      <WorkflowList
        workflows={workflows}
        selectedId={selectedWorkflow ? selectedWorkflow._id : ''}
        onSelect={setSelectedWorkflow}
        onDelete={handleDeleteWorkflow}
      />

      {selectedWorkflow && (
        <section className="actions-panel">
          <h2>Actions for {selectedWorkflow.title}</h2>

          <form className="workflow-form" onSubmit={addAction}>
            <input
              value={newAction}
              onChange={(event) => setNewAction(event.target.value)}
              placeholder="New action name"
            />
            <button className="primary-button" type="submit">
              Add action
            </button>
          </form>

          <ActionList
            actions={actions}
            onToggle={handleToggleAction}
            onDelete={handleDeleteAction}
          />
        </section>
      )}

      <p>
        <button className="delete-button" type="button" onClick={handleLogout}>
          Logout
        </button>
      </p>
    </main>
  )
}

export default Dashboard