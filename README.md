# Book Management API

## 1. About the Project

This project is a RESTful Book Management API developed using Node.js and Express.js for a small community library in Addis Ababa.

The API allows clients to retrieve, search, create, update, and delete books using HTTP requests. Book data is initially loaded from a local JSON file and maintained in memory while the server is running.

This project demonstrates core backend development concepts including Express routing, Node.js built-in modules, ES Modules, HTTP methods, input validation, and RESTful API design.

---

## 2. Features

- Retrieve all books
- Retrieve a specific book by ID
- Filter books by genre
- Create new books
- Replace existing books using PUT
- Partially update books using PATCH
- Delete books
- Health check endpoint
- Input validation
- Error handling
- Auto-generated IDs

---

## 3. Technologies Used

- JavaScript
- Node.js
- Express.js
- ES Modules
- node:fs/promises
- node:path
- process.env
- npm

---

## 4. How to Run

### Clone the Repository

```bash
git clone https://github.com/your-username/book-management-api.git
cd book-management-api
```

### Install Dependencies

```bash
npm ci
```

### Start the Server

```bash
npm start
```

Server runs on:

```text
http://localhost:3000
```

### Optional Environment Configuration

Create a `.env` file:

```text
PORT=3000
```

If no `.env` file exists, the application automatically uses port 3000.

---

## 5. API Routes

### Health Check

| Method | Route | Description |
|----------|-----------|-------------|
| GET | /health | Check if server is running |

---

### Book Collection

| Method | Route | Description |
|----------|-----------|-------------|
| GET | /books | Get all books |
| GET | /books?genre=Fiction | Filter books by genre |
| POST | /books | Create a book |

---

### Individual Books

| Method | Route | Description |
|----------|-----------|-------------|
| GET | /books/:id | Get book by ID |
| PUT | /books/:id | Replace book |
| PATCH | /books/:id | Partially update book |
| DELETE | /books/:id | Delete book |

---

## 6. Example Requests and Responses

### Create Book

Request:

```http
POST /books
```

```json
{
  "title": "Clean Architecture",
  "author": "Robert Martin",
  "genre": "Software"
}
```

Response:

```http
201 Created
```

```json
{
  "id": 4,
  "title": "Clean Architecture",
  "author": "Robert Martin",
  "genre": "Software"
}
```

---

### Replace Book

Request:

```http
PUT /books/4
```

```json
{
  "title": "Clean Architecture Updated",
  "author": "Robert C. Martin",
  "genre": "Programming"
}
```

Response:

```http
200 OK
```

---

### Partially Update Book

Request:

```http
PATCH /books/4
```

```json
{
  "genre": "Software Engineering"
}
```

Response:

```http
200 OK
```

---

### Delete Book

Request:

```http
DELETE /books/4
```

Response:

```http
204 No Content
```

---

### Example 400 Error

Request:

```http
GET /books/abc
```

Response:

```http
400 Bad Request
```

```json
{
  "error": "Invalid book id"
}
```

---

### Example 404 Error

Request:

```http
GET /books/999
```

Response:

```http
404 Not Found
```

```json
{
  "error": "Book not found"
}
```

---

## 7. Week 3 Concepts Demonstrated

### Node.js Versus Browser JavaScript

This application runs on Node.js, allowing server-side JavaScript execution and access to built-in modules such as `fs/promises` and `path`.

### Asynchronous File Operations and the Event Loop

The application loads book data asynchronously from `books.json` using:

```js
readFile()
```

This does not block the event loop while waiting for file operations.

### ES Modules and Module Organization

The project uses:

```js
import
export
```

Modules are separated into:

- app.js
- server.js
- books.js
- config.js

### process.env and Environment Configuration

The application reads the server port from:

```js
process.env.PORT
```

and defaults to port 3000.

### npm and package.json

Dependencies and scripts are managed through npm using:

```json
{
  "scripts": {
    "start": "node server.js"
  }
}
```

### Node.js Built-in Modules

The project uses:

- node:fs/promises
- node:path
- node:url

### Express Middleware and Routing

Express middleware is used to parse JSON requests:

```js
app.use(express.json());
```

Express routes handle HTTP requests and responses.

### HTTP Methods and Resource-Based API Design

The API uses RESTful principles:

- GET for retrieving resources
- POST for creating resources
- PUT for replacing resources
- PATCH for partial updates
- DELETE for removing resources

---

## 8. Limitations

Book data is stored only in memory after loading from `books.json`.

Changes made through POST, PUT, PATCH, and DELETE do not persist after the server is restarted.

Because no database is used, the application reloads the original data from `books.json` every time the server starts.

---

## Author

Bereket Kefeni

Backend Cohort 2

BeXpert AI-Powered Backend Development