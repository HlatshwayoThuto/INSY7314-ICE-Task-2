// errorHandler.js
// Central error-handling middleware. Must be registered LAST in index.js
// (after all routes) so Express recognises it as an error handler
// (it needs exactly 4 parameters: err, req, res, next).

const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};

module.exports = errorHandler;
