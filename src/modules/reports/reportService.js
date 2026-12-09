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
    const activeLoans = loans.filter(loan => loan.status === "active").length;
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

    // const loans = []; //Replace with actual loans data when integrated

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
    result.sort((a, b) => b.loanCount - a.loanCount);
    return result;
}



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
export function getMonthlyLoanStatistics(loans) {
    const monthlyStats = {};
    loans.forEach(loan => {
        const date = new Date(loan.borrowDate);
        if (Number.isNaN(date.getTime())) {
            return;
        }
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        if (!monthlyStats[monthKey]) {
            monthlyStats[monthKey] = 0;
        }
        monthlyStats[monthKey]++;
    });
    return Object.entries(monthlyStats)
        .map(([month, totalLoans]) => ({ month, totalLoans }))
      .sort((a, b) => a.month.localeCompare(b.month));

}
  
//Total Revenue Collected from Fines
export function getTotalFinesRevenue(fines) {
    const paidFines = fines.filter(fine => fine.status === "paid");
    const totalRevenue = paidFines.reduce((total, fine) => total + Number(fine.amount), 0);
    return totalRevenue;
}

//Books That Have Never Been Borrowed
export function getNeverBorrowedBooks(books, loans) {
    const neverBorrowedBooks = books.filter(book => {
        return !loans.some(loan => loan.bookId === book.id);
    });
    return neverBorrowedBooks;
}

//Members With the Most Unpaid Fines
export function getMembersWithMostUnpaidFines(fines) {
    const members = getAllMembers();
    const result = members.map(member => {
        const unpaidFines = fines.filter(fine => {
            return fine.memberId === member.id && fine.status === "unpaid";
            })
         });
         const totalUnpaidFines = unpaidFines.reduce((total, fine) => total + Number(fine.amount), 0);
         return {
            ...member,
            unpaidFinesCount: unpaidFines.length,
            totalUnpaidFines: totalUnpaidFines
         }
         result.sort((a, b) => b.totalUnpaidFines - a.totalUnpaidFines);
         return result.filter(member => member.totalUnpaidFines > 0);
}