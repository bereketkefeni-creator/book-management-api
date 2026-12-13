import express from "express";
import {
  getBooks,
  getBookById,
  getBooksByGenre,
  addBook,
  replaceBook,
  patchBook,
  deleteBook
} from "./books.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok"
  });
});

app.get("/books", (req, res) => {
  const genre = req.query.genre;

  if (!genre) {
    return res.json(getBooks());
  }

  if (!genre.trim()) {
    return res.status(400).json({
      error: "Genre cannot be empty"
    });
  }

  res.json(getBooksByGenre(genre));
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid book id"
    });
  }

  const book = getBookById(id);

  if (!book) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  res.json(book);
});


app.post("/books", (req, res) => {
  const { title, author, genre } = req.body;

  if (!title || !author || !genre) {
    return res.status(400).json({
      error: "title, author, and genre are required"
    });
  }

  const newBook = addBook(
    title.trim(),
    author.trim(),
    genre.trim()
  );

  res
    .status(201)
    .location(`/books/${newBook.id}`)
    .json(newBook);
});

app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid book id"
    });
  }

  const { title, author, genre } = req.body;

  if (!title || !author || !genre) {
    return res.status(400).json({
      error: "title, author, and genre are required"
    });
  }

  const book = replaceBook(
    id,
    title.trim(),
    author.trim(),
    genre.trim()
  );

  if (!book) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  res.json(book);
});



app.patch("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid book id"
    });
  }

  const updates = {};

  if (req.body.title) {
    updates.title = req.body.title.trim();
  }

  if (req.body.author) {
    updates.author = req.body.author.trim();
  }

  if (req.body.genre) {
    updates.genre = req.body.genre.trim();
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      error: "At least one field is required"
    });
  }

  const book = patchBook(id, updates);

  if (!book) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  res.json(book);
});


app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid book id"
    });
  }

  const deleted = deleteBook(id);

  if (!deleted) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  res.status(204).send();
});


app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

app.use((error, req, res, next) => {
  if (
    error instanceof SyntaxError &&
    error.status === 400 &&
    "body" in error
  ) {
    return res.status(400).json({
      error: "Malformed JSON"
    });
  }

  next(error);
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid book id"
    });
  }

  const deleted = deleteBook(id);

  if (!deleted) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  res.status(204).send();
});

export default app;