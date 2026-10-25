const mongoose = require('mongoose');
const path = require('path');

async function connectDB() {
  const mongoUrl = process.env.MANGO_URL?.trim();

  if (!mongoUrl) {
    const envFile = path.resolve(__dirname, '../../.env');
    throw new Error(
      `MANGO_URL is missing. Copy .env.example to ${envFile} and set your MongoDB connection string.`,
    );
  }

  if (mongoUrl.startsWith('replace_with_')) {
    const envFile = path.resolve(__dirname, '../../.env');
    throw new Error(
      `MANGO_URL in ${envFile} is still a placeholder. Replace it with your MongoDB Atlas connection string.`,
    );
  }

  if (!mongoUrl.startsWith('mongodb://') && !mongoUrl.startsWith('mongodb+srv://')) {
    throw new Error('MANGO_URL must start with mongodb:// or mongodb+srv://.');
  }

  await mongoose.connect(mongoUrl);
  console.log('Connected to MongoDB');
}

module.exports = connectDB;