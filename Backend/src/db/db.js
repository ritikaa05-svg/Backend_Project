const mongoose = require('mongoose');

async function connectDB() {
  const mongoUrl = process.env.MANGO_URL?.trim();

  if (!mongoUrl) {
    throw new Error('MANGO_URL is missing. Add your MongoDB connection string to .env.');
  }

  await mongoose.connect(mongoUrl);
  console.log('Connected to MongoDB');
}

module.exports = connectDB;