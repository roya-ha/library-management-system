import { getAllMembers } from "../members/memberService.js";

export function getLibraryStatistics(
    members,
    books,
    loans,
    reservations

) {
    const totalMembers = members.length;
    const totalBooks = books.length;
    const activeLoans = loans.filter(loan => !loan.returned).length;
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