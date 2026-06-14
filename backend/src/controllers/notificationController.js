const Notification = require('../models/Notification')

// GET /api/notifications
async function getNotifications(req, res, next) {
  try {
    const notifs = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50)
    res.json(notifs)
  } catch (err) { next(err) }
}

// PUT /api/notifications/:id/read
async function markRead(req, res, next) {
  try {
    const notif = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { read: true },
      { new: true }
    )
    if (!notif) return res.status(404).json({ message: 'Notification not found' })
    res.json(notif)
  } catch (err) { next(err) }
}

// PUT /api/notifications/read-all
async function markAllRead(req, res, next) {
  try {
    await Notification.updateMany({ user: req.user._id, read: false }, { read: true })
    res.json({ message: 'All notifications marked as read' })
  } catch (err) { next(err) }
}

// DELETE /api/notifications/:id
async function deleteNotification(req, res, next) {
  try {
    const notif = await Notification.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    if (!notif) return res.status(404).json({ message: 'Notification not found' })
    res.json({ message: 'Notification deleted' })
  } catch (err) { next(err) }
}

module.exports = { getNotifications, markRead, markAllRead, deleteNotification }
