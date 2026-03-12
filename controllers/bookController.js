const Book = require("../models/Book");

exports.addBook = async (req, res) => {
	try{
		const { title, isbn, author, totalCopies, genre, publisher } = req.body;

		const book = new Book({
			title,
			isbn,
			author,
			totalCopies,
			genre,
			publisher
		});

		const savedBook = await book.save();

		res.status(201).json({
			success: true,
			message: "Book added successfully",
			data: savedBook
		});
	}
	catch(error){
		res.status(500).json({
			success: false,
			message: "Error adding book",
			error: error.message
		});
	}
};


exports.getAllBooks = async (req, res) => {
	try{
		const books = await Book.find();

		res.status(200).json({
			success: true,
			message: "All books fetched successfully",
			data: books
		});
	}
	catch(error){
		res.status(500).json({
			success: false,
			message: "Error fetching books",
			error: error.message
		});
	}
};


exports.getBookById = async (req, res) => {
	try{
		const id = req.params.id;

		const book = await Book.findById(id);

		if(!book){
			return res.status(404).json({
				success: false,
				message: "Book not found"
			});
		}

		res.status(200).json({
			success: true,
			message: "Book fetched successfully",
			data: book
		});
	}
	catch(error){
		res.status(500).json({
			success: false,
			message: "Error fetching book",
			error: error.message
		});
	}
};


// Update Book
exports.updateBook = async (req, res) => {
	try{
		const id = req.params.id;

		const updatedBook = await Book.findByIdAndUpdate(
			id,
			req.body,
			{
				new: true,
				runValidators: true
			}
		);

		if(!updatedBook){
			return res.status(404).json({
				success: false,
				message: "Book not found"
			});
		}

		res.status(200).json({
			success: true,
			message: "Book updated successfully",
			data: updatedBook
		});
	}
	catch(error){
		res.status(500).json({
			success: false,
			message: "Error updating book",
			error: error.message
		});
	}
};


exports.deleteBook = async (req, res) => {
	try{
		const id = req.params.id;

		const deletedBook = await Book.findByIdAndDelete(id);

		if(!deletedBook){
			return res.status(404).json({
				success: false,
				message: "Book not found"
			});
		}

		res.status(200).json({
			success: true,
			message: "Book deleted successfully"
		});
	}
	catch(error){
		res.status(500).json({
			success: false,
			message: "Error deleting book",
			error: error.message
		});
	}
};


// Search Books
exports.searchBooks = async (req, res) => {
	try{
		const query = req.query.q;

		const books = await Book.find({
			$or: [
				{ title: { $regex: query, $options: "i" } },
				{ author: { $regex: query, $options: "i" } }
			]
		});

		res.status(200).json({
			success: true,
			message: "Search results fetched successfully",
			data: books
		});
	}
	catch(error){
		res.status(500).json({
			success: false,
			message: "Error searching books",
			error: error.message
		});
	}
};