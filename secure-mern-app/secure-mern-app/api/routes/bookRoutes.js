// bookRoutes.js
// Defines all routes for the /api/books resource and wires them to the
// appropriate controller functions and middleware.

const express = require("express");
const router = express.Router();

const {
  getAllBooks,
  getBookById,
  createBook,
} = require("../controllers/bookController");

const validateBookInput = require("../middleware/validateBookInput");

// GET /api/books - fetch all books
router.get("/", getAllBooks);

// GET /api/books/:id - fetch a single book by id
router.get("/:id", getBookById);

// POST /api/books - add a new book (validated first)
router.post("/", validateBookInput, createBook);

module.exports = router;
