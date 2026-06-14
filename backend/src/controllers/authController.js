const User = require('../models/User')
const { generateToken } = require('../utils/generateToken')

// POST /api/auth/register
async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }
    const existing = await User.findOne({ email })
    if (existing) return res.status(409).json({ message: 'Email already registered' })

    const user = await User.create({ name, email, password, role: role || 'Employee' })
    const token = generateToken(user._id)

    res.status(201).json({ user, token })
  } catch (err) { next(err) }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })

    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const token = generateToken(user._id)
    res.json({ user, token })
  } catch (err) { next(err) }
}

// GET /api/auth/me
async function getMe(req, res, next) {
  try {
    res.json({ user: req.user })
  } catch (err) { next(err) }
}

// PUT /api/auth/me
async function updateMe(req, res, next) {
  try {
    const allowed = ['name', 'email', 'role', 'avatar', 'theme', 'preferences']
    allowed.forEach(key => {
      if (req.body[key] !== undefined) req.user[key] = req.body[key]
    })
    await req.user.save()
    res.json({ user: req.user })
  } catch (err) { next(err) }
}

// PUT /api/auth/password
async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body
    const user = await User.findById(req.user._id).select('+password')

    if (!(await user.comparePassword(currentPassword))) {
      return res.status(401).json({ message: 'Current password is incorrect' })
    }
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ message: 'New password must be at least 8 characters' })
    }
    user.password = newPassword
    await user.save()
    res.json({ message: 'Password updated successfully' })
  } catch (err) { next(err) }
}

module.exports = { register, login, getMe, updateMe, changePassword }
