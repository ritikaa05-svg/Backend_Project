const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MANGO_URL);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
}

module.exports = connectDB;