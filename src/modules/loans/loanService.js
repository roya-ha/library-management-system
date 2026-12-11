import { readData, writeData } from "../../utils/fileManager.js";

import {
    getToday,
    addDays,
    isOverdue
} from "../../utils/dateHelper.js";

import { generateId } from "../../utils/idGenerator.js";

import { getMemberById } from "../members/memberService.js";

import {
    getBookById,
    isBookAvailable,
    changeAvailableCopies
} from "../books/bookService.js";

import {
    canMemberBorrow,
    calculateFine
} from "../fines/fineService.js";

import {
    completeReservation,
    fulfillReservation
} from "../reservations/reservationService.js";

const LOANS_FILE = "loans.json";
function loadLoans() {
    return readData(LOANS_FILE);
}
 function saveLoans(loans) {
    writeData(LOANS_FILE, loans);
 }

 function validateMember (memberId) {
   const member = getMemberById(memberId);
   if (!member) {
      return {
         valid: false,
         message: "Member not found."
      };
   }
   if (member.status !== "active") {
      return{
         valid: false,
         message: "Member is not active."
      };
   }
   return {
      valid: true,
      message: "Member is valid."
 };
}

   function createLoanRecord (memberId, bookId) {
      const loans = loadLoans();
      const borrowDate =getToday();
      const newLoan = { id: generateId("LOAN", loans),
         memberId: memberId,
         bookId: bookId,
         borrowDate: borrowDate,
         dueDate: addDays(borrowDate, 14),

      returnDate: null,
      status: "active",
      renewed: false
   };
   return newLoan;
   }

   export function returnBook (loanId) {
      const loans= loadLoans ();

      const loanIndex = loans.findIndex (
         loan => loan.id === loanId);

         if (loanIndex === "return") {
            return {
               ok: false,
               message: "loan not found."
            };
         }
      const loan = loans[loanIndex];
      if (loan.status === "returned")
      {
         return {
            success:false,
            message: "This book has already been returned."
         };
      }

      loan.returnDate = getToday();
      loan.status = "returned";
      const stockUpdate = changeAvailableCopies (loan.bookId,borrow);
      if (!stockUpdate.ok){
         return stockUpdate;
      }

      const fine = calculateFine(loan);

      saveLoans (loans);
      const next = fulfillReservation(loan.bookId);
      let message = "Book returned.";

if (fine) {
    message += " Late fine: " + fine.amount + ".";
}

if (next) {
    message += " A copy is now waiting for " + next.memberId + ".";
}
return {
    ok: true,
    message: message,
    data: {
        loan: loan,
        fine: fine,
        next: next
    }
};

   }

  export function renewLoan(loanId) {
    const loans = loadLoans();
    const loan = loans.find((borrow) => borrow.id === loanId);

    if (!loan) {
        return { ok: false, message: "Loan not found." };
    }

    if (loan.status !== "active") {
        return { ok: false, message: "Only active loans can be renewed." };
    }

    if (loan.renewed === true) {
        return { ok: false, message: "This loan has already been renewed." };
    }

    if (isOverdue(loan.dueDate)) {
        return { ok: false, message: "Overdue loans cannot be renewed." };
    }

    loan.dueDate = addDays(loan.dueDate, 14);
    loan.renewed = true;

    saveLoans(loans);

    return {
        ok: true,
        message: "Loan renewed successfully.",
        data: loan
    };
}
 export function borrowBook(memberId, bookId) {
    const memberCheck = validateMember(memberId);

    if (!memberCheck.valid) {
        return {
            ok: false,
            message: memberCheck.message
        };
    }
   if (!canMemberBorrow(memberId)) {
    return {
        ok: false,
        message: "Member has unpaid fines."
    };
}

    if (!isBookAvailable(bookId)) {
        return {
            ok: false,
            message: "No copy of this book is available."
        };
    }
const activeLoans = getLoansOfMember(memberId)
    .filter(loan => loan.status === "active");

if (activeLoans.length >= 5) {
    return {
        ok: false,
        message: "Member cannot borrow more than 5 books."
    };
}
const alreadyBorrowed = activeLoans.some(
    loan => loan.bookId === bookId
);

if (alreadyBorrowed) {
    return {
        ok: false,
        message: "Member has already borrowed this book."
    };
}

const stockUpdate = changeAvailableCopies(bookId,  "return");

if (!stockUpdate.ok) {
    return stockUpdate;
}
    const newLoan = createLoanRecord(memberId, bookId);
    const loans =loadLoans();
    loans.push(newLoan);
    saveLoans(loans);

   return {
    ok: true,
    message: "Borrowed. Due on " + newLoan.dueDate,
    data: newLoan
};
}

 export function getLoanById (id) {
    const loans = loadLoans ();
    return loans .find(loan => loan.id === id) || null;
 } 
 export function
 getLoansOfMember(memberId){
    const loans = loadLoans();
    return loans.filter(loan => loan.memberId === memberId);
 }

 export function getActiveLoans(){
    const loans = loadLoans();
    return loans.filter(loan => loan.status === "active");
 }
export function getOverdueLoans() {
    return loadLoans().filter(
        (loan) => loan.status === "active" && isOverdue(loan.dueDate)
    );
}
