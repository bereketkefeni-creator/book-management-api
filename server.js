import app from "./app.js";
import { port } from "./config.js";
import { loadBooks } from "./books.js";

await loadBooks();

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});