// validateBookInput.js
// Middleware that validates the request body before a new book is created.
// If validation fails, it responds immediately with a 400 error and never
// calls next(), so the request never reaches the controller.

const validateBookInput = (req, res, next) => {
  const { id, title, author, genre, publishedYear, price } = req.body;
  const errors = [];

  // Check that all required fields are present
  if (!id || typeof id !== "string" || id.trim() === "") {
    errors.push("id is required and must be a non-empty string");
  }

  if (!title || typeof title !== "string" || title.trim() === "") {
    errors.push("title is required and must be a non-empty string");
  }

  if (!author || typeof author !== "string" || author.trim() === "") {
    errors.push("author is required and must be a non-empty string");
  }

  if (!genre || typeof genre !== "string" || genre.trim() === "") {
    errors.push("genre is required and must be a non-empty string");
  }

  if (
    publishedYear === undefined ||
    typeof publishedYear !== "number" ||
    !Number.isInteger(publishedYear) ||
    publishedYear < 0 ||
    publishedYear > new Date().getFullYear()
  ) {
    errors.push(
      "publishedYear is required and must be a valid whole number (not in the future)"
    );
  }

  if (price === undefined || typeof price !== "number" || price < 0) {
    errors.push("price is required and must be a positive number");
  }

  // If there are any validation errors, stop here and respond with 400
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Input validation failed",
      errors,
    });
  }

  // All good — move on to the controller
  next();
};

module.exports = validateBookInput;
