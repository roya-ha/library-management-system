import { getAllMembers } from "../members/memberService.js";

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

