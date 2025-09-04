import React, { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const res = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
    );
    const data = await res.json();
    setBooks(data.docs.slice(0, 20)); // Show first 20 results
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Book Finder</h1>
      <form onSubmit={searchBooks} className="search-bar">
        <input
          type="text"
          placeholder="Search for books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>
      <div className="books-grid">
        {books.map((book) => (
          <div className="book-card" key={book.key}>
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  : "https://via.placeholder.com/150x220?text=No+Cover"
              }
              alt={book.title}
            />
            <div className="book-info">
              <h2>{book.title}</h2>
              <p>{book.author_name?.join(", ").slice(0,50) || "Unknown Author"}</p>
              <p>
                {book.first_publish_year
                  ? `Published: ${book.first_publish_year}`
                  : ""}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

