import fs from 'fs';
import path from 'path';
import { generatedId } from '../../utils/idGenerator.js';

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

export function calculateFine(LoanId) {
    const loans = readJson(LOANS-FILE);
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

            if (!existingFine && fineaAmount > 0 ) {
                const newFine = {
                    id:generateId('FINE', fines),
                    loanId:loan.memberId,
                    amount:fineAmount,
                    status:'unpaid',
                    createAt: new Date().toISOString().split('T'),
                    paidAt: null
                };
                fines.push(newFine);
                writeJson(FINES_FILE, fines);
            }
            return fineAmount;
}
