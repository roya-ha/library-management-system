function formatDate(dateObj) {
  return dateObj.toISOString().split("T")[0];
}

function getToday() {
    return formatDate(new Date());
}

function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return formatDate(result);
}

function getDateDifference(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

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