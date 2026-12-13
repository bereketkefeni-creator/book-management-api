import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

let books = [];
let nextId = 1;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const booksPath = path.join(__dirname, "books.json");

async function loadBooks() {
  try {
    const data = await readFile(booksPath, "utf-8");

    books = JSON.parse(data);

    nextId =
      Math.max(...books.map(book => book.id), 0) + 1;

    console.log("Books loaded successfully");
  } catch (error) {
    console.error(
      "Failed to load books.json:",
      error.message
    );

    process.exit(1);
  }
}

function getBooks() {
  return books;
}

function getBookById(id) {
  return books.find(book => book.id === id);
}

function getBooksByGenre(genre) {
  return books.filter(
    book =>
      book.genre.toLowerCase() ===
      genre.toLowerCase()
  );
}

function addBook(title, author, genre) {
  const newBook = {
    id: nextId++,
    title,
    author,
    genre
  };

  books.push(newBook);

  return newBook;
}

function replaceBook(id, title, author, genre) {
  const book = getBookById(id);

  if (!book) {
    return null;
  }

  book.title = title;
  book.author = author;
  book.genre = genre;

  return book;
}

function patchBook(id, updates) {
  const book = getBookById(id);

  if (!book) {
    return null;
  }

  Object.assign(book, updates);

  return book;
}

function deleteBook(id) {
  const index = books.findIndex(
    book => book.id === id
  );

  if (index === -1) {
    return false;
  }

  books.splice(index, 1);

  return true;
}

export {
  loadBooks,
  getBooks,
  getBookById,
  getBooksByGenre,
  addBook,
  replaceBook,
  patchBook,
  deleteBook
};