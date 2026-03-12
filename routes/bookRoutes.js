const express = require("express");
const router = express.Router();

const { 
	addBook,
	getAllBooks,
	getBookById,
	updateBook,
	deleteBook,
	searchBooks
} = require("../controllers/bookController");

router.post("/books", addBook);
router.get("/books", getAllBooks);
router.get("/books/search", searchBooks);
router.get("/books/:id", getBookById);
router.put("/books/:id", updateBook);
router.delete("/books/:id", deleteBook);

module.exports = router;