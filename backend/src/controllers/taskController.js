const Task = require('../models/Task')

// GET /api/tasks?status=&priority=&search=
async function getTasks(req, res, next) {
  try {
    const { status, priority, category, search } = req.query
    const filter = { owner: req.user._id }

    if (status && status !== 'all')   filter.status = status
    if (priority && priority !== 'all') filter.priority = priority
    if (category) filter.category = category
    if (search) filter.title = { $regex: search, $options: 'i' }

    const tasks = await Task.find(filter).sort({ createdAt: -1 })
    res.json(tasks)
  } catch (err) { next(err) }
}

// GET /api/tasks/:id
async function getTask(req, res, next) {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id })
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json(task)
  } catch (err) { next(err) }
}

// POST /api/tasks
async function createTask(req, res, next) {
  try {
    const task = await Task.create({ ...req.body, owner: req.user._id })
    res.status(201).json(task)
  } catch (err) { next(err) }
}

// PUT /api/tasks/:id
async function updateTask(req, res, next) {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json(task)
  } catch (err) { next(err) }
}

// DELETE /api/tasks/:id
async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id })
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json({ message: 'Task deleted', id: req.params.id })
  } catch (err) { next(err) }
}

// GET /api/tasks/analytics/summary
async function getAnalyticsSummary(req, res, next) {
  try {
    const ownerId = req.user._id
    const [total, completed, inProgress, pending, cancelled] = await Promise.all([
      Task.countDocuments({ owner: ownerId }),
      Task.countDocuments({ owner: ownerId, status: 'completed' }),
      Task.countDocuments({ owner: ownerId, status: 'in-progress' }),
      Task.countDocuments({ owner: ownerId, status: 'pending' }),
      Task.countDocuments({ owner: ownerId, status: 'cancelled' }),
    ])

    const overdue = await Task.countDocuments({
      owner: ownerId,
      status: { $ne: 'completed' },
      dueDate: { $lt: new Date() },
    })

    const byCategory = await Task.aggregate([
      { $match: { owner: ownerId } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ])

    res.json({
      total, completed, inProgress, pending, cancelled, overdue,
      completionRate: total ? Math.round((completed / total) * 100) : 0,
      byCategory,
    })
  } catch (err) { next(err) }
}

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask, getAnalyticsSummary }
