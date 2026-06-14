const mongoose = require('mongoose')

const notificationSchema = new mongoose.Schema(
  {
    user:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type:  { type: String, enum: ['deadline', 'mention', 'completed', 'assigned'], required: true },
    title: { type: String, required: true },
    body:  { type: String, default: '' },
    read:  { type: Boolean, default: false },
    relatedTask: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Notification', notificationSchema)
