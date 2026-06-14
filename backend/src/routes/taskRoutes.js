const express = require('express')
const {
  getTasks, getTask, createTask, updateTask, deleteTask, getAnalyticsSummary,
} = require('../controllers/taskController')
const { protect } = require('../middleware/auth')

const router = express.Router()

router.use(protect) // all task routes require auth

router.get('/analytics/summary', getAnalyticsSummary)

router.route('/')
  .get(getTasks)
  .post(createTask)

router.route('/:id')
  .get(getTask)
  .put(updateTask)
  .delete(deleteTask)

module.exports = router
