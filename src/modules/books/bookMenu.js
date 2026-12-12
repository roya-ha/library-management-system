import { 
  addBook, 
  getAllBooks, 
  searchBooks, 
  updateBook, 
  removeBook, 
  addCopy, 
  changeAvailableCopies, 
  getBookDetails, 
} from "./bookService.js"; 
 
function showBookMenu() { 
  console.log("\n===== BOOK MANAGEMENT ====="); 
  console.log("1. Add Book"); 
  console.log("2. View All Books"); 
  console.log("3. Search Book"); 
  console.log("4. Update Book"); 
  console.log("5. Remove Book"); 
  console.log("6. Add Copy"); 
  console.log("7. Borrow Book"); 
  console.log("8. Return Book"); 
  console.log("9. Book Details"); 
  console.log("0. Back to Main Menu"); 
} 
 
export async function bookMenu(ask) { 
  let choice; 
 
  do { 
    showBookMenu(); 
    choice = await ask("Choose an option: "); 
 
    switch (choice) { 
      case "1": { 
        const title = await ask("Enter book title: "); 
        const author = await ask("Enter author name: "); 
        const isbn = await ask("Enter ISBN: "); 
        const genre = await ask("Enter genre: "); 
        const year = await ask("Enter publication year: "); 
        const copies = await ask("Enter number of copies: "); 
 
        const result = addBook({ 
          title, 
          author, 
          isbn, 
          genre, 
          year, 
          totalCopies: Number(copies), 
        }); 
        console.log(result.message); 
        break; 
      } 
 
      case "2": { 
        const books = getAllBooks(); 
        if (books.length === 0) { 
          console.log("No books found."); 
        } else { 
          console.table(books); 
        } 
        break; 
      } 
 
      case "3": { 
        const query = await ask("Enter title, author, genre, or ISBN: "); 
        const results = searchBooks(query); 
        if (results.length === 0) { 
          console.log("No matching books found."); 
        } else { 
          console.table(results); 
        } 
        break; 
      } 
 
      case "4": { 
        const id = await ask("Enter book ID: "); 
        const title = await ask("Enter new title (leave blank to keep): "); 
        const author = await ask("Enter new author (leave blank to keep): "); 
        const genre = await ask("Enter new genre (leave blank to keep): "); 
        const year = await ask("Enter new year (leave blank to keep): "); 
        const isbn = await ask("Enter new ISBN (leave blank to keep): "); 
        const totalCopies = await ask("Enter new total copies (leave blank to keep): "); 
 
        const result = updateBook(id, { 
          title, 
          author, 
          genre, 
          year, 
          isbn, 
          totalCopies: totalCopies ? Number(totalCopies) : undefined, 
        }); 
        console.log(result.message); 
        break; 
      } 
 
      case "5": { 
        const id = await ask("Enter book ID to remove: "); 
        const result = removeBook(id); 
        console.log(result.message); 
        break; 
      } 
 
      case "6": { 
        const id = await ask("Enter book ID: "); 
        const result = addCopy(id); 
        console.log(result.message); 
        break; 
      } 
 
      case "7": { 
        const id = await ask("Enter book ID: "); 
        const result = changeAvailableCopies(id, "borrow"); 
        console.log(result.message); 
        break; 
      } 
 
      case "8": { 
        const id = await ask("Enter book ID: "); 
        const result = changeAvailableCopies(id, "return"); 
        console.log(result.message); 
        break; 
      } 
 
      case "9": { 
        const id = await ask("Enter book ID: "); 
        const result = getBookDetails(id); 
        if (result.ok) { 
          console.log(result.data); 
        } else { 
          console.log(result.message); 
        } 
        break; 
      } 
 
      case "0": 
        break; 
 
      default: 
        console.log("Invalid option. Please try again."); 
    } 
  } while (choice !== "0"); 
}