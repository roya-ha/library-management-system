import {
  addBook,
  getAllBooks,
  searchBooks,
  updateBook,
  removeBook,
  addCopy,
  changeAvailableCopies,
  getBookDetails
} from "./bookService.js";

import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({
  input,
  output
});

async function showBookMenu() {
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
  console.log("0. Exit");

  const choice = await rl.question("Choose an option: ");

  return choice;
}
async function startBookMenu() {
  let choice;

  do {
    choice = await showBookMenu();

    switch (choice) {
  case "2":
    console.log(getAllBooks());
    break;
  case "9": {
    const id = await rl.question("Enter book ID: ");
    const result = getBookDetails(id);
    console.log(result);
     break;
  }
  


    case "1": {
  const title = await rl.question("Enter book title: ");
  const author = await rl.question("Enter author name: ");
  const isbn = await rl.question("Enter ISBN: ");
  const genre = await rl.question("Enter genre: ");
  const year = await rl.question("Enter publication year: ");
  const copies = await rl.question("Enter number of copies: ");

  const result = addBook({
    title,
    author,
    isbn,
    genre,
    year,
    totalCopies: Number(copies)
  });

  console.log(result);
  break;
}
  case "3": {
  const query = await rl.question("Enter book title or author: ");

  const result = searchBooks(query);

  console.log(result);

  break;
}
  case "4": {
  const id = await rl.question("Enter book ID: ");

  const title = await rl.question("Enter new title: ");
  const author = await rl.question("Enter new author: ");
  const genre = await rl.question("Enter new genre: ");
  const year = await rl.question("Enter new year: ");
  const isbn = await rl.question("Enter new ISBN: ");
  const totalCopies = await rl.question("Enter new total copies: ");

  const result = updateBook(id, {
    title,
    author,
    genre,
    year,
    isbn,
    totalCopies: Number(totalCopies)
  });

  console.log(result);
  break;
}
  case "5": {
  const id = await rl.question("Enter book ID to remove: ");

  const result = removeBook(id);

  console.log(result);

  break;
}
  case "6": {
  const id = await rl.question("Enter book ID: ");

  const result = addCopy(id);

  console.log(result);

  break;
}
  case "7": {
  const id = await rl.question("Enter book ID: ");

  const result = changeAvailableCopies(id, "borrow");

  console.log(result);

  break;
}
  case "8": {
  const id = await rl.question("Enter book ID: ");

  const result = changeAvailableCopies(id, "return");

  console.log(result);

  break;
}
case "0":
  break;

  default:
    console.log("Invalid option. Please try again.");
}

  } while (choice !== "0");

  console.log("Exiting Book Management...");
  rl.close();
}

startBookMenu();
