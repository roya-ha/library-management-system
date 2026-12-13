import {  ask as defaultAsk } from '../../utils/input.js';
import { 
    calculateFine,
    getUnpaidFines,
    
    payFine,
    canMemberBorrow,
    getTotalOutstandingFines,

} from './fineService.js';

export async function fineMenu(ask = defaultAsk) {
    let back = false;

    while (!back) {
        console.log("\n==========================================");
        console.log("       Fine Management    ");
        console.log("==========================================");
        console.log("1. Calculate Fine");
        console.log("2. View Unpaid Fines");
        
        console.log("3. Pay Fines");
        console.log("4. Check Borrow Limit");
        console.log("5. Total Unpaid Report");
        console.log("0. Back to Main Menu");
          
        const choice = await ask("Choose an option: ");
         

        if (choice === "1") {
            const loanId = await ask("Enter Loan ID: ");
            console.log("Calculated Fine:", calculateFine(loanId));
        } else if (choice === "2"){
            const memberId = await ask("Enter Member ID: ");
            console.log("Unpaid Fines:", getUnpaidFines(memberId));
        
        } else if (choice === "3") {
            const memberId = await ask("Enter Member ID: ");
            console.log("Paid:", payFine(memberId));
        } else if (choice === "4") {
            const memberId = await ask("Enter Member ID: ");
            console.log("Can Borrow:", canMemberBorrow(memberId));
        
        } else if (choice === "5") {
            console.log("Total Outstanding Fines:", getTotalOutstandingFines());
        } else if (choice === "0"){
            back = true;
        } else {
            console.log("Invalid option. Please try again.");
        }
    }
}
