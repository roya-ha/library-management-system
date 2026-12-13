import { getAllMembers } from "../members/memberService.js";
import { isOverdue, getDaysOverdue } from "../../utils/dateHelper.js";

export function getLibraryStatistics(
    members = [],
    books = [],
    loans = [],
    reservations = []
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

export function getMemberStatistics(members = getAllMembers()) {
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
export function getMostBorrowedBooks(books = [], loans = []) {
    const bookBorrowCount = {};

    loans.forEach(loan => {
        const bookId = loan.bookId;
        bookBorrowCount[bookId] = (bookBorrowCount[bookId] || 0) + 1;
    });

    const result = books.map(book => ({
        id: book.id,
        borrowCount: bookBorrowCount[book.id] || 0
    }));

    result.sort((a, b) => b.borrowCount - a.borrowCount);
    return result;
}

export function getMostActiveMembers(loans = [], member = getAllMembers()) {
    const memberLoanCount = {};

    loans.forEach(loan => {
        const memberId = loan.memberId;
        memberLoanCount[memberId] = (memberLoanCount[memberId] || 0) + 1;
    });

    const result = members.map(member => ({
        id: member.id,
        name: member.name || member.fullName,
        loanCount: memberLoanCount[member.id] || 0
    }));

    result.sort((a, b) => b.loanCount - a.loanCount);
    return result;
}

export function getOverdueLoans(loans = []) {
    const overdueLoans = loans.filter(loan => loan.status === "active" && isOverdue(loan.dueDate))
    .map(loan => ({
        ...loan,
        daysOverdue: getDaysOverdue(loan.dueDate)
    }));

    overdueLoans.sort((a, b) => b.daysOverdue - a.daysOverdue);
    return overdueLoans;
}

export function getMonthlyLoanStatistics(loans = []) {
    const monthlyStats = {};

    loans.forEach(loan => {
        const date = new Date(loan.borrowDate);
        if (Number.isNaN(date.getTime())) {
            return;
        }
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        monthlyStats[monthKey] = (monthlyStats[monthKey] || 0) + 1;
    });

    return Object.entries(monthlyStats)
        .map(([month, totalLoans]) => ({ month, totalLoans }))
      .sort((a, b) => a.month.localeCompare(b.month));
}
  
export function getTotalFinesRevenue(fines = []) {
    const paidFines = fines.filter(fine => fine.status === "paid");
    const totalRevenue = paidFines.reduce((total, fine) => total + Number(fine.amount || 0), 0);
    return totalRevenue;
}

export function getNeverBorrowedBooks(books = [], loans = []) {
    return books.filter(book =>
        !loans.some(loan => loan.bookId === book.id));
    }

export function getMembersWithMostUnpaidFines(fines = [], members = getAllMembers()) {
    const result = members.map(member => {
        const unpaidFines = fines.filter(
            fine => fine.memberId === member.id && fine.status === "unpaid"
         );
         const totalUnpaidFines = unpaidFines.reduce(
            (total, fine) => total + Number(fine.amount || 0), 0);
         return {
            id: member.id,
            name: member.name || member.fullName,
            unpaidFinesCount: unpaidFines.length,
            totalUnpaidFines
         };
        });
         result.sort((a, b) => b.totalUnpaidFines - a.totalUnpaidFines);
         return result.filter(member => member.totalUnpaidFines > 0);
    }