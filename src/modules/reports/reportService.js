import { getAllMembers } from "../members/memberService.js";
import {
    isOverdue,
    getDaysOverdue
} from "../../utils/dateHelper.js";

export function getLibraryStatistics(
    members,
    books,
    loans,
    reservations

) {
    const totalMembers = members.length;
    const totalBooks = books.length;
    const activeLoans = loans.filter(loan => loan.status === "active").lenght;
    const totalReservations = reservations.length;

    return {
        totalMembers,
        totalBooks,
        activeLoans,
        totalReservations,
    };
}

export function getMemberStatistics() {
    const members = getAllMembers();
    const totalMembers = members.length;
    const activeMembers = members.filter(member => member.status === "active").length;
    const inactiveMembers = members.filter(member => member.status === "inactive").length;

    return {
        totalMembers,
        activeMembers,
        inactiveMembers
    };
}

//Most borrowed books
export function getMostBorrowedBooks(books, loans) {
    const bookBorrowCount = {};

    loans.forEach(loan => {
        const bookId = loan.bookId;
        if (bookBorrowCount[bookId]) {
            bookBorrowCount[bookId]++;
        } else {
            bookBorrowCount[bookId] = 1;
        }
    });
    const result = books.map(book => ({
        ...book,
        borrowCount: bookBorrowCount[book.id] || 0
    }));

    result.sort((a, b) => b.borrowCount - a.borrowCount);
    return result;
}

// Most active members
export function getMostActiveMembers() {
    const members = getAllMembers();

    const loans = []; //Replace with actual loans data when inegrated

    const memberLoanCount = {};

    loans.forEach(loan => {
        const memberId = loan.memberId;
        if (memberLoanCount[memberId]) {
            memberLoanCount[memberId]++;
        } else {
            memberLoanCount[memberId] = 1;
        }
    });

    const result = members.map(member => ({
        ...member,
        loanCount: memberLoanCount[member.id] || 0
    }));
    return result;
}

    result.sort((a, b) => b.loanCount - a.loanCount);
    return result;

//All currently overdue loans
export function getOverdueLoans(loans) {
    const overdueLoans = loans.filter(loan => isOverdue(loan.dueDate))
    .map(loan => ({
        ...loan,
        daysOverdue: getDaysOverdue(loan.dueDate)
    }));

    overdueLoans.sort((a, b) => b.daysOverdue - a.daysOverdue);
    return overdueLoans;
}

// Monthly Loan Statistics
export function getMonthlyLoanStatistics(loans, year, month) {
    const monthlyStats = {};
    loans.forEach(loan => {
        const date = new Date(loan.borrowDate);

        const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        if (!monthlyStats[month]) {
            monthlyStats[month] = 0;
            monthlyStats[month]++;
        } else {
            monthlyStats[month] = 1;
        }
    });
    return Object.entries(monthlyStats).map(([month, totalLoans]) => ({ month, totalLoans }));
}

//Total Revenue Collected from Fines
