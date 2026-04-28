// backend/config/db.js

import mongoose from "mongoose";

const url = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/COMP5347"

export const connectDatabase = async () => {
	try {
		const conn = await mongoose.connect(url);
		console.log("Success: Connection to Database Established.");
	} catch (error) {
		console.error(`Failed to Connect to Database: ${error.message}`);
		process.exit(1);
	}
};

