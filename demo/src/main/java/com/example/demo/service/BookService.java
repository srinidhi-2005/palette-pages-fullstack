package com.example.demo.service;

import com.example.demo.entity.Book;
import com.example.demo.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.exception.BookNotFoundException;

import java.util.List;

@Service
public class BookService {

    @Autowired
    private BookRepository repository;

    // Save Book
    public Book saveBook(Book book) {
        return repository.save(book);
    }

    // Get All Books
    public List<Book> getAllBooks() {
        return repository.findAll();
    }

    // Get Book By ID
    public Book getBookById(int id) {
        return repository.findById(id)
                .orElseThrow(() -> new BookNotFoundException("Book not found with id " + id));
    }

    // Search a book by title
    public List<Book> searchByTitle(String title) {
        return repository.findByTitleContainingIgnoreCase(title);
    }

    // Search a book by author
    public List<Book> searchByAuthor(String author) {
        return repository.findByAuthorContainingIgnoreCase(author);
    }

    // Search a book by price
    public List<Book> searchByPrice(double price) {
        return repository.findByPrice(price);
    }

    // Update Book
    public Book updateBook(Book book) {
        return repository.save(book);
    }

    // Delete Book
    public String deleteBook(int id) {
        repository.deleteById(id);
        return "Book Deleted Successfully";
    }
}