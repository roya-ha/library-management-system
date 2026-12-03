import {generateId} from "../../utils/idGenerator.js";
 export const books =[
    {
        id: "Book-0001",
        title: "Harry Potter and the Deathly Hallows",
        author: "j.k Rowling",
        genre: "Fantasy",
        year: 2007,
        totalCopies:10,
        availableCopies: 5
    },
    {

        id: "Book-0002",
        title: "Harry Potter and the Half-Blood Prince",
        author: "j.k Rowling",
        genre: "Fantasy",
        year: 2005,
        totalCopies:9,
        availableCopies: 3

    },
    {

        id: "Book-0003",
        title: "Harry Potter and the Goblet of Fire",
        author: "j.k Rowling",
        genre: "Fantasy",
        year: 2000,
        totalCopies:8,
        availableCopies: 4

    },
{
        id: "Book-0004",
        title: " Harry Potter and the Order of the Phoenix",
        author: "j.k Rowling",
        genre: "Fantasy",
        year: 2003,
        totalCopies:3,
        availableCopies: 3

    },
    {
        id: "Book-0005",
        title: "The Kite Runner",
        author: "Khaled Hosseini",
        genre: "Novel",
        year: 2003,
        totalCopies:5,
        availableCopies: 2
    }
]
export function getAllBooks() {
    return books;
}

export function getBookById(id) { 
    return books.find(book => book.id === id);}

    export function searchBooks(query){
        const searchTerm = query.toLowerCase();
        return books.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) );
    }

    export function isBookAvailable(id) {
        const book = getBookById(id);
        return book !== undefined && book.availableCopies > 0;

    }
   export function addBook(bookData) {
    if(
        !bookData.title || !bookData.author || !bookData.genre || !bookData.year || !bookData.totalCopies) {
    return {
        ok: false,
        message: "Please fill in all book information"
    };
}
const duplicate = books.find(
    book=> book.isbn === bookData.isbn
);
if(duplicate) {
    return {
        ok: false,
        message: "A book with the same ISBN already exists"
    };
} 
if (bookData. totalCopies <=0) {
    return{
        ok: false,
        message: "Copies must be greater than zero"
    };
}
const newBook = {
    id: generateId("Book", books),
    title: bookData.title.trim(),
    author: bookData.author.trim(),
    genre: bookData.genre,
    year: Number(bookData.year),
    totalCopies: Number(bookData.totalCopies),
    isbn: bookData.isbn,
    availableCopies: Number(bookData.totalCopies)};

    books.push(newBook);
    return {
        ok: true,
        message: "Book added successfully",
        book: newBook,
        data:newBook
    };

   }

export function updateBook(bookId, updatedData) {
    const book = books.find(book => book.id === bookId);
    if (!book) {
        return {
            ok: false,
            message: "Book not found"
        };
    }
    if (updatedData.title) {
        book.title = updatedData.title.trim();
    }
    if (updatedData.author) {
        book.author = updatedData.author.trim();
    }
    if (updatedData.genre) {
        book.genre = updatedData.genre;
    }
    if (updatedData.year) {
        book.year = Number(updatedData.year);
    }
    if (updatedData.isbn) {
        book.isbn = updatedData.isbn;
    }
    if (updatedData.totalCopies !== undefined) {
        const newTotal = Number(updatedData.totalCopies);

        const borrowedCopies = book.totalCopies - book.availableCopies;
        if (newTotal < borrowedCopies) {
            return {
                ok: false,
                message: "Total copies cannot be less than borrowed copies"
            };
        }
    const addedCopies = newTotal - book.totalCopies;
    book.availableCopies += addedCopies;
    book.totalCopies = newTotal;}

    return {
        ok: true,
        message: "Book updated successfully",
        data: book
    };
}

export function removeBook(bookId) {
    const bookIndex = books.findIndex(book => book.id === bookId);
    if (bookIndex === -1) {
        return {
            ok: false,
            message: "Book not found"
        };
    }
    books.splice(bookIndex, 1);
    return {
        ok: true,
        message: "Book removed successfully"
    };
    
}
export function addCopy(bookId)
{
    const book = books.find(book => book.id === bookId);
    if (!book) {
        return {
            ok: false,
            message: "Book not found"
        };
    }
    book.totalCopies += 1;
    book.availableCopies += 1;
    return {
        ok: true,
        message: "Copy added successfully",
        data: book
    };}
