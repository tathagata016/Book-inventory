const Book = require("../models/Book");

// Add a new book (admin only)
const addBook = async (req, res) => {
  try {
    const { title, author, publicationDate, quantity, genre } = req.body;
    
    const newBook = new Book({
      title,
      author,
      publicationDate,
      quantity,
      genre,
      imageUrl: req.file?.path || "", // get the uploaded image URL
    });

    await newBook.save();
    res.status(201).json({ message: "Book added", book: newBook });

  } catch (err) {
    res.status(500).json({ message: "Error adding book", error: err.message });
  }
};


// Get all books
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: "Error fetching books", error: err.message });
  }
};


// Get book by ID
const getBookById = async (req, res) => {
    const id=req.params.id
  try {
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ message: "Error fetching book", error: err.message });
  }
};


// Update book (admin only)
const updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true }
    );
    if (!updatedBook) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book updated", book: updatedBook });
  } catch (err) {
    res.status(500).json({ message: "Error updating book", error: err.message });
  }
};


// Delete book (admin only)
const deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting book", error: err.message });
  }
};

module.exports = {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
};