# Secure MERN App API — Structured Backend API (Books)

INSY7314 ICE Task 2 — Structured Backend API Development with Express.

## Setup

```bash
cd api
npm install
npm start
```

Server runs at: `http://localhost:4000`

## Routes / Endpoints Tested on Postman

### 1. Root route
`GET http://localhost:4000`

Returns a welcome message confirming the server is up.

### 2. Health route
`GET http://localhost:4000/health`

Returns server health status and a timestamp.

### 3. Get all books
`GET http://localhost:4000/api/books`

Returns the full in-memory list of books.

### 4. Get a single book by id
`GET http://localhost:4000/api/books/b1`

Returns a single book matching the given `id`. Returns `404` if not found.

### 5. Add a new book
`POST http://localhost:4000/api/books`

Header: `Content-Type: application/json`

#### Sample Request Bodies (5 new items)

**Request 1**
```json
{
  "id": "b4",
  "title": "Harry Potter and the Philosopher's Stone",
  "author": "J.K. Rowling",
  "genre": "Fantasy",
  "publishedYear": 1997,
  "price": 210.0
}
```

**Request 2**
```json
{
  "id": "b5",
  "title": "The Da Vinci Code",
  "author": "Dan Brown",
  "genre": "Thriller",
  "publishedYear": 2003,
  "price": 175.5
}
```

**Request 3**
```json
{
  "id": "b6",
  "title": "Sapiens",
  "author": "Yuval Noah Harari",
  "genre": "Non-Fiction",
  "publishedYear": 2011,
  "price": 260.0
}
```

**Request 4**
```json
{
  "id": "b7",
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "genre": "Fiction",
  "publishedYear": 1988,
  "price": 140.0
}
```

**Request 5**
```json
{
  "id": "b8",
  "title": "Atomic Habits",
  "author": "James Clear",
  "genre": "Self-Help",
  "publishedYear": 2018,
  "price": 199.99
}
```

## Input Validation Checks Tested

The following invalid requests were sent to `POST /api/books` to confirm the
`validateBookInput` middleware correctly rejects bad input with a `400` status:

**Missing required field (title)**
```json
{
  "id": "b9",
  "author": "Unknown Author",
  "genre": "Fiction",
  "publishedYear": 2020,
  "price": 100.0
}
```

**Wrong data type (publishedYear as a string)**
```json
{
  "id": "b10",
  "title": "Test Book",
  "author": "Test Author",
  "genre": "Fiction",
  "publishedYear": "not-a-year",
  "price": 100.0
}
```

**Negative price**
```json
{
  "id": "b11",
  "title": "Test Book",
  "author": "Test Author",
  "genre": "Fiction",
  "publishedYear": 2020,
  "price": -50
}
```

## Project Structure

```
secure-mern-app/
└── api/
    ├── controllers/
    │   └── bookController.js
    ├── middleware/
    │   ├── errorHandler.js
    │   └── validateBookInput.js
    ├── routes/
    │   └── bookRoutes.js
    ├── .env
    ├── .gitignore
    ├── index.js
    ├── package.json
    └── package-lock.json
```

## GitHub Repository

Link: _<add your GitHub repository link here>_
