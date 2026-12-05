import { readData,writeData  } from "../../utils/fileManager.js";
 import { getToday,addDays } from "../../utils/dateHelper.js";
 import { generateId } from "../../utils/idGenerator.js";
 import { getMemberById } from "../members/memberService.js";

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
      status: "active"
   };
   loans.push(newLoan);
   saveLoans(loans);
   return newLoan;
   }

   export function returnBook (loanId) {
      const loans= loadLoans ();

      const loanIndex = loans.findIndex (
         loan => loan.id === loanId);

         if (loanIndex === -1) {
            return {
               success: false,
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

      saveLoans (loans);
      return{
         success: true,
         message: "Book returned successfully.",
         loan:loan
      };
   }
 export function borrowBook (memberId, bookId) {
    const memberCheck = validateMember(memberId);

    if (!memberCheck.valid) {
       return {
         success: false,
         message: memberCheck.message
       };
    }
    return{
      success:false,
      message: "book availability check is not connected yet."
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
    const loans = loadLoans();
    const today = getToday();

    let updated = false;

    const overdueLoans = loans.filter(loan => {
        if (
            loan.status !== "returned" &&
            loan.dueDate < today
        ) {
            if (loan.status !== "overdue") {
                loan.status = "overdue";
                updated = true;
            }
            return true;
        }
        return false;
    });

    if (updated) {
        saveLoans(loans);
    }

    return overdueLoans;
}