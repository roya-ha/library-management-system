export const DAILY_FINE_RATE = 10;
export const MAX_UNPAID_LIMIT = 50;

export function createFine(id, loanId, memberId, amount) {
    return {
        id,
        loanId,
        memberId,
        amount,
        status:'unpaid',
        createdAt: new Date().toISOString().split('T')[0],
        paidAt:null
    };
}