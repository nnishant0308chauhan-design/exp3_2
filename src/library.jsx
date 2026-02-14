import { useState } from "react";
import "./Library.css";

function Library() {
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "S. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  // Add Book
  const addBook = () => {
    if (title && author) {
      const newBook = {
        id: Date.now(),
        title,
        author,
      };
      setBooks([...books, newBook]);
      setTitle("");
      setAuthor("");
    }
  };

  // Remove Book
  const removeBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Filter Books
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Library Management System</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      {/* Add Book */}
      <div className="form">
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button onClick={addBook}>Add Book</button>
      </div>

      {/* Book List */}
      {filteredBooks.map((book) => (
        <div key={book.id} className="book-card">
          <div>
            <h2>{book.title}</h2>
            <p>by {book.author}</p>
          </div>
          <button
            className="remove"
            onClick={() => removeBook(book.id)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Library;
