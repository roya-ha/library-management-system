import * as reports from "../reportService/js";
export async function reportMenu(rl) {
    let running = true;
    while (running) {
        console.log("=====================================");
        console.log("          Report Menu");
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

        const choice = await new Promise(resolve => {
            rl.question("Choose an option: ", resolve);
        });

        switch (choice) {
            case "1":
                reports.getTotalStatistics();
                break;
            case "2":
                reports.getMostBorrowedBooks();
                break;
            case "3":
                reports.getMostActiveMembers();
                break;
            case "4":
                reports.getOverdueLoans();
                break;
            case "5":
                reports.getMonthlyLoanStatistics();
                break;
            case "6":
                reports.getTotalRevenueFromFines();
                break;
            case "7":
                reports.getBooksNeverBorrowed();
                break;
            case "8":
                reports.getMembersWithMostUnpaidFines();
                break;
            case "0":
                running = false;
                break;
            default:
                console.log("Invalid option. Please try again.");
        }

    }
}