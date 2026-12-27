const mongoose = require('mongoose')

const workflowSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Workflow title is required'],
      trim: true,
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Workflow', workflowSchema)