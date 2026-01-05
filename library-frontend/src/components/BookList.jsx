import { useState } from "react";

function BookList() {
  const [books, setBooks] = useState([
    { id: 1, title: "C Programming", author: "Dennis Ritchie" },
    { id: 2, title: "Java Basics", author: "James Gosling" },
    { id: 3, title: "Python Fundamentals", author: "Guido van Rossum" },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAuthor, setEditAuthor] = useState("");

  // Add new book
  const addBook = () => {
    if (!newTitle || !newAuthor) return;
    const newBook = {
      id: books.length + 1,
      title: newTitle,
      author: newAuthor,
    };
    setBooks([...books, newBook]);
    setNewTitle("");
    setNewAuthor("");
  };

  // Delete book
  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Start editing
  const startEdit = (book) => {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditAuthor(book.author);
  };

  // Save edit
  const saveEdit = () => {
    setBooks(
      books.map((book) =>
        book.id === editingId ? { ...book, title: editTitle, author: editAuthor } : book
      )
    );
    setEditingId(null);
    setEditTitle("");
    setEditAuthor("");
  };

  // Filter books by search
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="book-section">
      <h2>Available Books</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* Add Book Form */}
      <div className="add-book-form">
        <input
          type="text"
          placeholder="Book Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Author"
          value={newAuthor}
          onChange={(e) => setNewAuthor(e.target.value)}
        />
        <button onClick={addBook}>Add Book</button>
      </div>

      {/* Book List */}
      {filteredBooks.map((book) => (
        <div className="book-card" key={book.id}>
          {editingId === book.id ? (
            <>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <input
                type="text"
                value={editAuthor}
                onChange={(e) => setEditAuthor(e.target.value)}
              />
              <button onClick={saveEdit} className="save-btn">
                Save
              </button>
            </>
          ) : (
            <>
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <button onClick={() => startEdit(book)} className="edit-btn">
                Edit
              </button>
              <button onClick={() => deleteBook(book.id)} className="delete-btn">
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default BookList;
