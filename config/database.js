const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = () => {
	mongoose.connect(process.env.DB_URL)
	.then(() => {
		console.log("Database connected successfully");
	})
	.catch((error) => {
		console.log("Database connection failed");
		console.error(error);
		process.exit(1);
	});
};

module.exports = connectDB;