import React, { useEffect, useState } from "react";
import axios from "axios";

function AddBook({
    refreshBooks,
    editingBook,
    setEditingBook
}) {

    const [book, setBook] = useState({
        title: "",
        author: "",
        price: "",
        imageUrl: ""
    });

    useEffect(() => {

        if (editingBook) {

            setBook(editingBook);
        }

    }, [editingBook]);

    const handleChange = (e) => {

        setBook({
            ...book,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            // UPDATE BOOK
            if (editingBook) {

                await axios.put(
                    "http://localhost:8081/books",
                    book
                );

                alert("Book Updated Successfully");

            }

            // ADD BOOK
            else {

                await axios.post(
                    "http://localhost:8081/books",
                    book
                );

                alert("Book Added Successfully");
            }

            setBook({
                title: "",
                author: "",
                price: "",
                imageUrl: ""
            });

            setEditingBook(null);

            refreshBooks();

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="form-container">

            <h2>
                {
                    editingBook
                        ? "Edit Book"
                        : "Add Book"
                }
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Enter title"
                    value={book.title}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="author"
                    placeholder="Enter author"
                    value={book.author}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Enter price"
                    value={book.price}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Enter image URL"
                    value={book.imageUrl || ""}
                    onChange={handleChange}
                />

                <button type="submit">

                    {
                        editingBook
                            ? "Update Book"
                            : "Add Book"
                    }

                </button>

            </form>

        </div>
    );
}

export default AddBook;