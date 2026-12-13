import * as reports from "./reportService.js";
import { readData } from "../../utils/fileManager.js";
import { getAllMembers } from "../members/memberService.js";
import { getAllBooks } from "../books/bookService.js";

export async function reportMenu(ask) {
  let running = true;
  while (running) {
    console.log("\n=====================================");
    console.log("             Report Menu");
    console.log("=====================================");
    console.log("1. Total Library Statistics");
    console.log("2. Most Borrowed Books");
    console.log("3. Most Active Members");
    console.log("4. Overdue Loans");
    console.log("5. Monthly Loan Statistics");
    console.log("6. Total Revenue Collected from Fines");
    console.log("7. Books That Have Never Been Borrowed");
    console.log("8. Members with Most Unpaid Fines");
    console.log("0. Back to Main Menu");
    console.log("=====================================");

    const choice = await ask("Choose an option: ");

    if (choice === "1") {
      const stats = reports.getLibraryStatistics(
        getAllMembers(),
        getAllBooks(),
        readData("loans.json"),
        readData("reservations.json"),
      );

      console.log("\n--- Total Library Statistics ---");
      console.table(stats);
    } else if (choice === "2") {
      const books = reports.getMostBorrowedBooks(
        getAllBooks(),
        readData("loans.json"),
      );

      console.log("\n--- Most Borrowed Books ---");
      books.length ? console.table(books) : console.log("No books found.");
    } else if (choice === "3") {
      const members = reports.getMostActiveMembers(readData("loans.json"));

      console.log("\n--- Most Active Members ---");

      members.length
        ? console.table(members)
        : console.log("No members found.");
    } else if (choice === "4") {
      const overdue = reports.getOverdueLoans(readData("loans.json"));

      console.log("\n--- Overdue Loans ---");

      overdue.length
        ? console.table(overdue)
        : console.log("No overdue loans.");
    } else if (choice === "5") {
      const monthly = reports.getMonthlyLoanStatistics(readData("loans.json"));

      console.log("\n--- Monthly Loan Statistics ---");
      monthly.length ? console.table(monthly) : console.log("No loan history.");
    } else if (choice === "6") {
      const revenue = reports.getTotalFinesRevenue(readData("fines.json"));

      console.log(`\nTotal Revenue Collected from Fines: $${revenue}`);
    } else if (choice === "7") {
      const neverBorrowed = reports.getNeverBorrowedBooks(
        getAllBooks(),
        readData("loans.json"),
      );

      console.log("\n--- Books Never Borrowed ---");
      neverBorrowed.length
        ? console.table(neverBorrowed)
        : console.log("All books have been borrowed at least once.");
    } else if (choice === "8") {
      const unpaidMembers = reports.getMembersWithMostUnpaidFines(
        readData("fines.json"),
      );

      console.log("\n--- Members with Most Unpaid Fines ---");
      unpaidMembers.length
        ? console.table(unpaidMembers)
        : console.log("No unpaid fines.");
    } else if (choice === "0") {
      running = false;
    } else {
      console.log("Invalid option. Please try again.");
    }
  }
}
