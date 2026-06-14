const mongoose = require('mongoose')
const bcrypt   = require('bcryptjs')

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: {
      type: String,
      enum: ['Student', 'Teacher', 'Professor', 'Home Manager', 'Employee', 'Business Owner', 'Other'],
      default: 'Employee',
    },
    avatar: { type: String, default: '' },
    theme: { type: String, enum: ['dark', 'light', 'eye'], default: 'dark' },
    preferences: {
      emailNotifications: { type: Boolean, default: true },
      pushNotifications:  { type: Boolean, default: true },
      deadlineReminders:  { type: Boolean, default: true },
      teamMentions:       { type: Boolean, default: true },
      weeklyDigest:       { type: Boolean, default: true },
    },
    twoFactorEnabled: { type: Boolean, default: false },
  },
  { timestamps: true }
)

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password)
}

userSchema.methods.toJSON = function () {
  const obj = this.toObject()
  delete obj.password
  delete obj.__v
  return obj
}

module.exports = mongoose.model('User', userSchema)
