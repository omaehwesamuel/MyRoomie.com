const mongoose = require('mongoose');

const MONGODB_URI = (process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/myroomie').trim();

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  });
  console.log('MongoDB connected successfully');
}

module.exports = connectDB;
