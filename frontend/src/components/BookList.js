import React, { useEffect, useState } from "react";
import axios from "axios";
import AddBook from "./AddBook";

function BookList() {

    const [books, setBooks] = useState([]);
    const [editingBook, setEditingBook] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [searchType, setSearchType] = useState("title");

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {

        try {

            const response = await axios.get(
                "http://localhost:8081/books"
            );

            setBooks(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const deleteBook = async (id) => {

        try {

            await axios.delete(
                `http://localhost:8081/books/${id}`
            );

            alert("Book Deleted");

            fetchBooks();

        } catch (error) {

            console.log(error);
        }
    };

    const editBook = (book) => {
        setEditingBook(book);
    };

    const searchBooks = async () => {

        if (searchText.trim() === "") {

            fetchBooks();
            return;
        }

        try {

            const response = await axios.get(
                `http://localhost:8081/books/${searchType}/${searchText}`
            );

            setBooks(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="main-layout">

            <AddBook
                refreshBooks={fetchBooks}
                editingBook={editingBook}
                setEditingBook={setEditingBook}
            />

            <div className="books-section">

                <div className="search-container">

                    <input
                        type="text"
                        placeholder="Search books..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />

                    <select
                        value={searchType}
                        onChange={(e) => setSearchType(e.target.value)}
                    >

                        <option value="title">
                            Title
                        </option>

                        <option value="author">
                            Author
                        </option>

                        <option value="price">
                            Price
                        </option>

                    </select>

                    <button onClick={searchBooks}>
                        Search
                    </button>

                    <button onClick={fetchBooks}>
                        Reset
                    </button>

                </div>

                <h2>All Books</h2>

                {
                    books.length === 0 ? (

                        <p className="empty-text">
                            No books available
                        </p>

                    ) : (

                        <div className="books-grid">

                            {
                                books.map((book) => (

                                    <div className="book-card" key={book.id}>

                                        {
                                            book.imageUrl &&
                                            <img
                                                src={book.imageUrl}
                                                alt={book.title}
                                            />
                                        }

                                        <div className="book-content">

                                            <h3>{book.title}</h3>

                                            <p>
                                                <strong>Author:</strong> {book.author}
                                            </p>

                                            <p>
                                                <strong>Price:</strong> ₹{book.price}
                                            </p>

                                            <div className="button-groups">
                                                <button
                                                    className="delete-btn"
                                                    onClick={() => deleteBook(book.id)}
                                                >
                                                    Delete
                                                </button>

                                                <button
                                                    className="edit-btn"
                                                    onClick={() => editBook(book)}
                                                >
                                                    Edit
                                                </button>
                                            </div>

                                        </div>

                                    </div>
                                ))
                            }

                        </div>
                    )
                }

            </div>

        </div>
    );
    
}

export default BookList;