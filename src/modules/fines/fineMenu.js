import readline from 'readline';
import {
    calculateFine,
    getUnpaidFines,
    payFine,
    canMemberBorrow,
    getTotalOutstandingFines

} from './fineService.js';
import { resourceLimits } from 'worker_threads';
import { ChildProcess } from 'child_process';

function ask(rl, question) {
    return new Promise(resolve => rl.question(question, resolve));
}

export async function showFineMenu() {
    const rl = readline.createInterface({
        input:process.stdin,
        output:process.stdout
    });

let exit = false;
while (!exit) {
    console.log('\n=== Fine Management ===');
    console.log('1. Calculate Fine');
    console.log('2. View Unpaid Fines');
    console.log('3. Pay Fines');
    console.log('4. Check Borrow Limit');
    console.log('5. Total Unpaid Report');
    console.log('0. Back');

    const choice = await ask(rl, 'Select: ');
     
    if(choice === '1') {
        const loanId = await ask(rl, 'Loan ID: ');
        console.log('Fine:', calculateFine(loanId.trim()));

    } else if (choice === '2') {
        const memberId = await ask(rl, 'Member ID: ');
        console.log('Unpaid:', getUnpaidFines(memberId.trim()));
    } else if (choice === '3') {
        const memberId = await ask(rl, 'Member ID: ');
        console.log('Paid:', payFine(memberId.trim()));
    } else if (choice === '4') {
        const memberId = await ask(rl, 'Member ID: ');
        console.log('Can Borrow:', canMemberBorrow(memberId.trim()));

    } else if (choice === '5') {
       console.log('Total Unpaid:', getTotalOutstandingFines());

    } else if ( choice === '0') {
        exit = true;
    } else {
        console.log('Wrong choice!');
    }

}
rl.close();
  
  }