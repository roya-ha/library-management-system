   import { getToday }   from '../../utils/dateHelper.js';
   import { readData, writeData } from '../../utils/fileManager.js';
import { generateId } from '../../utils/idGenerator.js';
import { DAILY_FINE_RATE, MAX_UNPAID_LIMIT, createFine } from './fines.js';


const FINES_FILE = 'fines.json';
const LOANS_FILE = 'loans.json';
export function calculateFine(loanId) {
    const loans = readData(LOANS_FILE);
    const loan = loans.find(item => item.id === loanId);
    if (!loan) {
        return 0;
    }
    const dueDate = new Date(loan.dueDate);
    const returnDate = loan.returnDate ? new Date(loan.returnDate) : new Date(getToday());

    if (returnDate <= dueDate) {
        return 0; 
            }
            const diffTime = returnDate - dueDate;
            const overdueDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)   );
            const fineAmount = overdueDays * DAILY_FINE_RATE;

            const fines = readData(FINES_FILE);
            const existingFine = fines.find(f => f.loanId === loanId);

            if (!existingFine && fineAmount > 0 ) {
            const newFine = createFine(generateId('FINE', fines), loanId, loan.memberId, fineAmount);
                fines.push(newFine);
                writeData(FINES_FILE, fines);
            }
            return fineAmount;
}

export function getUnpaidFines(memberId){
    const fines = readData(FINES_FILE);
    return fines.filter(f => f.memberId === memberId && f.status === 'unpaid');
}
 export function payFine(memberId) {
    const fines = readData(FINES_FILE);
    let hasUpdated = false;
     
    const updatedFines = fines.map(fine =>{
        if (fine.memberId === memberId && fine.status === 'unpaid') {
            hasUpdated = true;
            return{
                ...fine,
                status: 'paid',
                paidAt: new Date().toISOString().split('T') [0]
            };

        }
        return fine;
    });
    if (!hasUpdated) {
        return false;
    }
    writeData(FINES_FILE, updatedFines);
    return true;
 }
 

 export function canMemberBorrow(memberId){
    const unpaidFines = getUnpaidFines(memberId);
    const totalUnpaid = unpaidFines.reduce((sum, fine) => sum + fine.amount, 0 );
    return totalUnpaid <= MAX_UNPAID_LIMIT;
 }


 export function getTotalOutstandingFines() {
    const fines = readData(FINES_FILE);
    return fines
    .filter(f => f.status === 'unpaid')
    .reduce((sum, fine) => sum + fine.amount, 0   );
 }