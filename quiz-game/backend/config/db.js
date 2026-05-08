// backend/config/db.js
/*
import mongoose from "mongoose";

const url = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/comp5347"

export const connectDB = async () => {
	try {
		const conn = await mongoose.connect(url);
		console.log("Success: Connection to Database Established.");
	} catch (error) {
		console.error(`Failed to Connect to Database: ${error.message}`);
		process.exit(1);
	}
};
*/

const mongoose = require('mongoose');
const seedDefaultCategory = require('../scripts/seedDefaultCategory');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    await seedDefaultCategory();

  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;