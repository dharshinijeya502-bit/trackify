const mongoose = require('mongoose')

async function connectDB() {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/trackify'
    await mongoose.connect(uri)
    console.log('✅ MongoDB connected:', uri)
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message)
    console.warn('⚠️  Server will continue running, but database operations will fail.')
    console.warn('    Install & start MongoDB, or set MONGO_URI to a remote cluster (e.g. MongoDB Atlas).')
  }
}

module.exports = connectDB
