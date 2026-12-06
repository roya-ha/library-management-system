function getToday() {
    return new Date();
}

function addDays(Date, days) {
    const result = new Date(Date);
    result.setDate(result.getDate() + days);
    return result;
}

function getDateDifference(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const difference = end - start;

    return Math.floor(difference / (1000 * 60 * 60 * 24));
}

function isOverdue(dueDate) {
    const today = new Date();
    const due = new Date (dueDate);
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    return due < today;
}

function getDaysOverdue(dueDate) {
    if (!isOverdue(dueDate)) {
        return 0;
    }
    const today = new Date();
    const due = new Date(dueDate);
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const difference = today - due;
    
    return Math.max(
        0,
        Math.floor(difference / (1000 *60* 60 * 24))
    )
}

export {
    getToday,
    addDays,
    getDateDifference,
    isOverdue,
    getDaysOverdue
};