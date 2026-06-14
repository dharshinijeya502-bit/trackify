const express = require('express')
const { body } = require('express-validator')
const { register, login, getMe, updateMe, changePassword } = require('../controllers/authController')
const { protect } = require('../middleware/auth')

const router = express.Router()

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  ],
  register
)

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  login
)

router.get('/me', protect, getMe)
router.put('/me', protect, updateMe)
router.put('/password', protect, changePassword)

module.exports = router
