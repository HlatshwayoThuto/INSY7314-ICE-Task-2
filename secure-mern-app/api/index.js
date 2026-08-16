// index.js
// Entry point for the Structured Backend API (secure-mern-app).
// Sets up Express, controlled CORS, routes, and the central error handler.

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const bookRoutes = require("./routes/bookRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 4000;

// --- Middleware ---

// Parse incoming JSON request bodies
app.use(express.json());

// Controlled CORS configuration:
// Only allow requests from the specified origin(s), rather than using
// the wide-open default (cors()) which allows ANY origin.
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
  : ["http://localhost:3000"];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. Postman, curl) and whitelisted origins
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

// --- Routes ---

// Root route - simple welcome/status message
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the Secure MERN App API",
  });
});

// Health route - lets us quickly check the server is up and running
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});

// Book resource routes
app.use("/api/books", bookRoutes);

// Catch-all for undefined routes (404)
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Central error handler - must be registered LAST
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
