const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
	title: {
		type: String,
		required: true,
		trim: true
	},
	isbn: {
		type: String,
		required: true,
		unique: true
	},
	author: {
		type: String,
		required: true
	},
	totalCopies: {
		type: Number,
		required: true,
		min: 1
	},
	genre: {
		type: String,
		required: true
	},
	publisher: {
		type: String,
		required: true
	},
	status: {
		type: String,
		default: "Available"
	}
}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);