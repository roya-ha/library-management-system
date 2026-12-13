import {
  borrowBook,
  returnBook,
  renewLoan,
  getLoansOfMember,
  getActiveLoans,
  getOverdueLoans,
} from "./loanService.js";

export async function loanMenu(ask) {
  let back = false;

  while (!back) {
    console.log("\n=====================================");
    console.log("           Loan Management");
    console.log("=====================================");
    console.log("1. Borrow a book");
    console.log("2. Return a book");
    console.log("3. Renew a loan");
    console.log("4. Loans of a member");
    console.log("5. Current active loans");
    console.log("6. Overdue loans");
    console.log("0. Back to main menu");
    console.log("=====================================");

    const choice = await ask("Choose: ");

    if (choice === "1") {
      const memberId = await ask("Member ID: ");
      const bookId = await ask("Book ID: ");

      const result = borrowBook(memberId, bookId);
      console.log(result.message);
    } else if (choice === "2") {
      const loanId = await ask("Loan ID: ");

      const result = returnBook(loanId);
      console.log(result.message);
    } else if (choice === "3") {
      const loanId = await ask("Loan ID: ");

      const result = renewLoan(loanId);
      console.log(result.message);
    } else if (choice === "4") {
      const memberId = await ask("Member ID: ");
      const memberLoans = getLoansOfMember(memberId);
      if (memberLoans.length === 0) {
        console.log("No loans found for this member.");
      } else {
        console.table(memberLoans);
      }
    } else if (choice === "5") {
      const activeLoans = getActiveLoans();
      if (activeLoans.length === 0) {
        console.log("No active loans found.");
      } else {
        console.table(activeLoans);
      }
    } else if (choice === "6") {
      const overdueLoans = getOverdueLoans();
      if (overdueLoans.length === 0) {
        console.log("No overdue loans found.");
      } else {
        console.table(overdueLoans);
      }
    } else if (choice === "0") {
      back = true;
    } else {
      console.log("Invalid choice. Try again.");
    }
  }
}
