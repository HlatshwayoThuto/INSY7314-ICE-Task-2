// bookController.js
// Handles the business logic for all /api/books routes.
// Data is stored temporarily in-memory (resets when the server restarts).

// Temporary in-memory data store for books
let books = [
  {
    id: "b1",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    publishedYear: 1937,
    price: 150.0,
  },
  {
    id: "b2",
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    publishedYear: 1965,
    price: 180.0,
  },
  {
    id: "b3",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    publishedYear: 1949,
    price: 120.0,
  },
];

// @desc    Get all books
// @route   GET /api/books
const getAllBooks = (req, res) => {
  res.status(200).json({
    success: true,
    count: books.length,
    data: books,
  });
};

// @desc    Get a single book by id
// @route   GET /api/books/:id
const getBookById = (req, res, next) => {
  const { id } = req.params;
  const book = books.find((b) => b.id === id);

  if (!book) {
    // Pass a custom error to the central error handler
    const error = new Error(`Book with id '${id}' not found`);
    error.statusCode = 404;
    return next(error);
  }

  res.status(200).json({
    success: true,
    data: book,
  });
};

// @desc    Create (add) a new book
// @route   POST /api/books
// Note: input validation is handled upstream by the validateBookInput middleware,
// so by the time we reach this controller, req.body is already trusted/valid.
const createBook = (req, res) => {
  const { id, title, author, genre, publishedYear, price } = req.body;

  const newBook = {
    id,
    title,
    author,
    genre,
    publishedYear,
    price,
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: "Book created successfully",
    data: newBook,
  });
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
};
