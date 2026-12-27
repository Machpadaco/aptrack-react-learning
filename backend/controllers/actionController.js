const Action = require('../models/Action')
const Workflow = require('../models/Workflow')

async function findOwnedWorkflow(req, res) {
  const workflow = await Workflow.findOne({
    _id: req.params.workflowId,
    user: req.user._id,
  })

  if (!workflow) {
    res.status(404).json({ message: 'Workflow not found' })
    return null
  }

  return workflow
}

async function getActions(req, res) {
  try {
    const workflow = await findOwnedWorkflow(req, res)
    if (!workflow) return

    const actions = await Action.find({
      workflow: workflow._id,
      user: req.user._id,
    }).sort({ createdAt: 1 })

    res.json(actions)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

async function createAction(req, res) {
  try {
    const workflow = await findOwnedWorkflow(req, res)
    if (!workflow) return

    const { title } = req.body
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Action title is required' })
    }

    const action = await Action.create({
      workflow: workflow._id,
      user: req.user._id,
      title: title.trim(),
    })

    res.status(201).json(action)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

async function updateAction(req, res) {
  try {
    const workflow = await findOwnedWorkflow(req, res)
    if (!workflow) return

    const action = await Action.findOne({
      _id: req.params.actionId,
      workflow: workflow._id,
      user: req.user._id,
    })

    if (!action) {
      return res.status(404).json({ message: 'Action not found' })
    }

    if (req.body.title) action.title = req.body.title.trim()
    if (typeof req.body.completed === 'boolean') {
      action.completed = req.body.completed
    }

    const updatedAction = await action.save()
    res.json(updatedAction)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

async function deleteAction(req, res) {
  try {
    const workflow = await findOwnedWorkflow(req, res)
    if (!workflow) return

    const action = await Action.findOne({
      _id: req.params.actionId,
      workflow: workflow._id,
      user: req.user._id,
    })

    if (!action) {
      return res.status(404).json({ message: 'Action not found' })
    }

    await action.deleteOne()
    res.json({ message: 'Action deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { getActions, createAction, updateAction, deleteAction }