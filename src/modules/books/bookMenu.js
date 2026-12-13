import {
  addBook,
  searchBooks,
  updateBook,
  removeBook,
  addCopy,
  getBookDetails,
  getPaginatedBooks,
} from "./bookService.js";

function showBookMenu() {
  console.log("\n=====================================");
  console.log("           Book Management");
  console.log("=====================================");
  console.log("1. Add Book");
  console.log("2. View All Books");
  console.log("3. Search Book");
  console.log("4. Update Book");
  console.log("5. Remove Book");
  console.log("6. Add Copy");
  console.log("7. Book Details");
  console.log("0. Back to Main Menu");
  console.log("=====================================");
}

export async function bookMenu(ask) {
  let choice = "";

  while (choice !== "0") {
    showBookMenu();
    choice = await ask("Choose an option: ");

    if (choice === "1") {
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
        totalCopies: copies,
      });
      console.log(result.message);
    } else if (choice === "2") {
      let page = 1;
      let viewingPages = true;

      while (viewingPages) {
        const result = getPaginatedBooks(page, 5);

        if (result.totalItems === 0) {
          console.log("No books found.");
          break;
        }

        console.log(
          `\n--- Books List (Page ${result.currentPage} of ${result.totalPages} | Total: ${result.totalItems}) ---`,
        );
        console.table(result.items);

        const nav = await ask("\nEnter [n] Next, [p] Previous, or [0] Back: ");
        const action = nav.trim().toLowerCase();

        if (action === "n" && result.currentPage < result.totalPages) {
          page++;
        } else if (action === "p" && result.currentPage > 1) {
          page--;
        } else if (action === "0") {
          viewingPages = false;
        } else {
          console.log("\nNo more pages in that direction or invalid key.");
        }
      }
    } else if (choice === "3") {
      const query = await ask("Enter title, author, genre, or ISBN: ");
      const results = searchBooks(query);
      if (results.length === 0) {
        console.log("No matching books found.");
      } else {
        console.table(results);
      }
    } else if (choice === "4") {
      const id = await ask("Enter book ID: ");
      const title = await ask("Enter new title (leave blank to keep): ");
      const author = await ask("Enter new author (leave blank to keep): ");
      const genre = await ask("Enter new genre (leave blank to keep): ");
      const year = await ask("Enter new year (leave blank to keep): ");
      const isbn = await ask("Enter new ISBN (leave blank to keep): ");
      const totalCopies = await ask(
        "Enter new total copies (leave blank to keep): ",
      );

      const result = updateBook(id, {
        title,
        author,
        genre,
        year,
        isbn,
        totalCopies: totalCopies ? Number(totalCopies) : undefined,
      });
      console.log(result.message);
    } else if (choice === "5") {
      const id = await ask("Enter book ID to remove: ");
      const result = removeBook(id);
      console.log(result.message);
    } else if (choice === "6") {
      const id = await ask("Enter book ID: ");
      const result = addCopy(id);
      console.log(result.message);
    } else if (choice === "7") {
      const id = await ask("Enter book ID: ");
      const result = getBookDetails(id);
      if (result.ok) {
        console.log(result.data);
      } else {
        console.log(result.message);
      }
    } else if (choice === "0") {
      console.log("Returning to Main Menu...");
    } else {
      console.log("Invalid option. Please try again.");
    }
  }
}
