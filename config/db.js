/**
 * @fileoverview Database configuration module.
 * Establishes connection to MongoDB using Mongoose.
 * Reads connection string from MONGODB_URI environment variable.
 */

const mongoose = require('mongoose');

/**
 * Connects to MongoDB database.
 * @async
 * @function connectDB
 * @returns {Promise<void>}
 * @throws {Error} Exits process on connection failure.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
