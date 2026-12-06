import {
    borrowBook,
    returnBook,
    renewLoan,
    getLoansOfMember,
    getActiveLoans,
    getOverdueLoans
} from "./loanService.js";

export async function runLoanMenu(ask) {
    let back = false;

    while (!back) {
        console.log("\n===== LOAN MANAGEMENT =====");
        console.log("1. Borrow a book");
        console.log("2. Return a book");
        console.log("3. Renew a loan");
        console.log("4. Loans of a member");
        console.log("5. Current active loans");
        console.log("6. Overdue loans");
        console.log("0. Back to main menu");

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

            console.table(getLoansOfMember(memberId));

        } else if (choice === "5") {
            console.table(getActiveLoans());

        } else if (choice === "6") {
            console.table(getOverdueLoans());

        } else if (choice === "0") {
            back = true;

        } else {
            console.log("Invalid choice. Try again.");
        }
    }
}