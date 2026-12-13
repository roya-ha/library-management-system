import { generateId } from "../../utils/idGenerator.js";
import { readData, writeData } from "../../utils/fileManager.js";
import { isValidISBN, isNotEmpty } from "../../utils/validator.js";

export function getAllBooks() {
  return readData("books.json");
}

export function getBookById(id) {
  const books = readData("books.json");
  return books.find((book) => book.id === id);
}

export function searchBooks(query) {
  const books = readData("books.json");
  const searchTerm = query.toLowerCase().trim();
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm) ||
      book.genre.toLowerCase().includes(searchTerm) ||
      (book.isbn && book.isbn.toLowerCase().includes(searchTerm)),
  );
}

export function isBookAvailable(id) {
  const book = getBookById(id);
  return book !== undefined && book.availableCopies > 0;
}

export function addBook(bookData) {
  if (
    !isNotEmpty(bookData.title) ||
    !isNotEmpty(bookData.author) ||
    !isNotEmpty(bookData.genre) ||
    !bookData.year ||
    !isNotEmpty(bookData.isbn) ||
    !bookData.totalCopies
  ) {
    return {
      ok: false,
      message: "Please fill in all book information.",
    };
  }

  if (!isValidISBN(bookData.isbn)) {
    return {
      ok: false,
      message: "Invalid ISBN format (must be 10 or 13 digits).",
    };
  }

  const books = readData("books.json");
  const cleanIsbn = bookData.isbn.trim();
  const duplicate = books.find((book) => book.isbn === cleanIsbn);

  if (duplicate) {
    return {
      ok: false,
      message: "A book with the same ISBN already exists.",
    };
  }

  const copies = Number(bookData.totalCopies);
  if (Number.isNaN(copies) || copies <= 0) {
    return {
      ok: false,
      message: "Copies must be a number greater than zero.",
    };
  }

  const newBook = {
    id: generateId("BOOK", books),
    title: bookData.title.trim(),
    author: bookData.author.trim(),
    genre: bookData.genre.trim(),
    year: Number(bookData.year),
    isbn: cleanIsbn,
    totalCopies: copies,
    availableCopies: copies,
  };

  books.push(newBook);
  writeData("books.json", books);

  return {
    ok: true,
    message: "Book added successfully.",
    data: newBook,
  };
}

export function updateBook(bookId, updatedData) {
  const books = readData("books.json");
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return {
      ok: false,
      message: "Book not found.",
    };
  }

  if (isNotEmpty(updatedData.title)) book.title = updatedData.title.trim();
  if (isNotEmpty(updatedData.author)) book.author = updatedData.author.trim();
  if (isNotEmpty(updatedData.genre)) book.genre = updatedData.genre.trim();
  if (updatedData.year) book.year = Number(updatedData.year);

  if (isNotEmpty(updatedData.isbn)) {
    if (!isValidISBN(updatedData.isbn)) {
      return {
        ok: false,
        message: "Invalid ISBN format.",
      };
    }
    book.isbn = updatedData.isbn.trim();
  }

  if (updatedData.totalCopies !== undefined) {
    const newTotal = Number(updatedData.totalCopies);
    if (Number.isNaN(newTotal) || newTotal <= 0) {
      return {
        ok: false,
        message: "Total copies must be greater than zero.",
      };
    }

    const borrowedCopies = book.totalCopies - book.availableCopies;
    if (newTotal < borrowedCopies) {
      return {
        ok: false,
        message: "Total copies cannot be less than borrowed copies.",
      };
    }

    const addedCopies = newTotal - book.totalCopies;
    book.availableCopies += addedCopies;
    book.totalCopies = newTotal;
  }

  writeData("books.json", books);
  return {
    ok: true,
    message: "Book updated successfully.",
    data: book,
  };
}

export function removeBook(bookId) {
  const books = readData("books.json");
  const bookIndex = books.findIndex((book) => book.id === bookId);

  if (bookIndex === -1) {
    return {
      ok: false,
      message: "Book not found.",
    };
  }

  const book = books[bookIndex];
  if (book.availableCopies < book.totalCopies) {
    return {
      ok: false,
      message: "Cannot remove book while copies are currently borrowed.",
    };
  }

  books.splice(bookIndex, 1);
  writeData("books.json", books);

  return {
    ok: true,
    message: "Book removed successfully.",
  };
}

export function addCopy(bookId) {
  const books = readData("books.json");
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return {
      ok: false,
      message: "Book not found.",
    };
  }

  book.totalCopies += 1;
  book.availableCopies += 1;
  writeData("books.json", books);

  return {
    ok: true,
    message: "Copy added successfully.",
    data: book,
  };
}

export function changeAvailableCopies(bookId, action) {
  const books = readData("books.json");
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return {
      ok: false,
      message: "Book not found.",
    };
  }

  if (action === "borrow") {
    if (book.availableCopies === 0) {
      return {
        ok: false,
        message: "No available copies.",
      };
    }
    book.availableCopies -= 1;
  } else if (action === "return") {
    if (book.availableCopies === book.totalCopies) {
      return {
        ok: false,
        message: "All copies are already available.",
      };
    }
    book.availableCopies += 1;
  } else {
    return {
      ok: false,
      message: "Invalid action.",
    };
  }

  writeData("books.json", books);
  return {
    ok: true,
    message: "Book availability updated successfully.",
    data: book,
  };
}

export function getBookDetails(bookId) {
  const book = getBookById(bookId);
  if (!book) {
    return {
      ok: false,
      message: "Book not found.",
    };
  }
  return {
    ok: true,
    data: book,
  };
}

export function getPaginatedBooks(page = 1, pageSize = 5) {
  const books = readData("books.json");
  const totalPages = Math.ceil(books.length / pageSize) || 1;
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  return {
    items: books.slice(startIndex, startIndex + pageSize),
    currentPage,
    totalPages,
    totalItems: books.length,
  };
}
