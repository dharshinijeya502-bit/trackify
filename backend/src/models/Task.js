const mongoose = require('mongoose')

const subtaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    done:  { type: Boolean, default: false },
  },
  { _id: false, timestamps: false }
)

const taskSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    category:    { type: String, default: 'Work' },
    priority:    { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
    status:      { type: String, enum: ['pending', 'in-progress', 'completed', 'cancelled'], default: 'pending' },
    dueDate:     { type: Date },
    tags:        [{ type: String }],
    subtasks:    [subtaskSchema],
    recurring:   { type: Boolean, default: false },
    recurrence:  { type: String, enum: ['daily', 'weekly', 'monthly', null], default: null },

    // Relations
    owner:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    assignees:   [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    dependsOn:   [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }],

    attachments: [{ name: String, url: String }],
  },
  { timestamps: true }
)

taskSchema.index({ owner: 1, status: 1 })
taskSchema.index({ owner: 1, dueDate: 1 })

module.exports = mongoose.model('Task', taskSchema)
