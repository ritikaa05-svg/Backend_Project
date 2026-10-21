const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect('mongodb+srv://Ritika:Avbgu2Uml3ziXb4A@backend.4iv4eqd.mongodb.net/project1');
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
}

module.exports = connectDB;