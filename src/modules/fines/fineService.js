import fs from 'fs';
import path from 'path';
import { generateId } from '../../utils/idGenerator.js';

const FINES_FILE = path.resolve('src/data/fines.json');
const LOANS_FILE = path.resolve('src/data/loans.json');
const DAILY_FINE_RATE = 10;


function readJson(filePath) {
    if(!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, '[ ]', 'utf-8');
        return [];
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return data.trim() ? JSON.parse(data) : [];
}
function writeJson(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function calculateFine(loanId) {
    const loans = readJson(LOANS_FILE);
    const loan = loans.find(item => item.id === loanId);
    if (!loan) {
        return 0;
    }
    const dueDate = new Date(loan.dueDate);
    const returnDate = loan.returnDate ? new Date(loan.returnDate) : new Date();

    if (returnDate <= dueDate) {
        return 0; 
            }
            const diffTime = returnDate - dueDate;
            const overdueDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)   );
            const fineAmount = overdueDays * DAILY_FINE_RATE;

            const fines = readJson(FINES_FILE);
            const existingFine = fines.find(f => f.loanId === loanId);

            if (!existingFine && fineAmount > 0 ) {
                const newFine = {
                    id:generateId('FINE', fines),
                    loanId:loan.id,
                    memberId: loan.memberId,
                    amount:fineAmount,
                    status:'unpaid',
                    createdAt: new Date().toISOString().split('T') [0] ,
                    paidAt: null
                };
                fines.push(newFine);
                writeJson(FINES_FILE, fines);
            }
            return fineAmount;
}

export function getUnpaidFines(memberId){
    const fines = readJson(FINES_FILE);
    return fines.filter(f => f.memberId === memberId && f.status === 'unpaid');
}
 export function payFine(memberId) {
    const fines = readJson(FINES_FILE);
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
    writeJson(FINES_FILE, updatedFines);
    return true;
 }
 const MAX_UNPAID_LIMIT = 50;

 export function canMemberBorrow(memberId){
    const unpaidFines = getUnpaidFines(memberId);
    const totalUnpaid = unpaidFines.reduce((sum, fine) => sum + fine.amount, 0 );
    return totalUnpaid <= MAX_UNPAID_LIMIT;
 }


 export function getTotalOutstandingFines() {
    const fines = readJson(FINES_FILE);
    return fines
    .filter(f => f.status === 'unpaid')
    .reduce((sum, fine) => sum + fine.amount, 0   );
 }