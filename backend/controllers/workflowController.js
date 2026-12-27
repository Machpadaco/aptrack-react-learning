const Workflow = require('../models/Workflow')
const Action = require('../models/Action')

async function getWorkflows(req, res) {
  try {
    const workflows = await Workflow.find({ user: req.user._id }).sort({
      createdAt: -1,
    })
    res.json(workflows)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

async function createWorkflow(req, res) {
  try {
    const { title } = req.body

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Workflow title is required' })
    }

    const workflow = await Workflow.create({
      user: req.user._id,
      title: title.trim(),
    })

    res.status(201).json(workflow)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

async function updateWorkflow(req, res) {
  try {
    const workflow = await Workflow.findOne({
      _id: req.params.id,
      user: req.user._id,
    })

    if (!workflow) {
      return res.status(404).json({ message: 'Workflow not found' })
    }

    if (req.body.title) {
      workflow.title = req.body.title.trim()
    }

    const updatedWorkflow = await workflow.save()
    res.json(updatedWorkflow)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

async function deleteWorkflow(req, res) {
  try {
    const workflow = await Workflow.findOne({
      _id: req.params.id,
      user: req.user._id,
    })

    if (!workflow) {
      return res.status(404).json({ message: 'Workflow not found' })
    }

    await Action.deleteMany({ workflow: workflow._id })
    await workflow.deleteOne()

    res.json({ message: 'Workflow deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  getWorkflows,
  createWorkflow,
  updateWorkflow,
  deleteWorkflow,
}