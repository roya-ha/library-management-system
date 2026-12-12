export function isValidEmail(email) {
    if (!email || typeof email !=='string') return false;
    const text = email.trim();
    return text.includes('@') && text.includes('.') && text.length > 5;
    
}

export function isValidPhone(phone) {
    if (typeof phone !== 'string') return false;
    const text = phone.trim();
    return text.length === 10 && text.startsWith('07') && !isNaN(text);


}

export function isValidISBN(isbn) {
    if (typeof isbn !== 'string') return false;
    const clean = isbn.replaceAll('-','').trim();
    const isRightLength = clean.length === 10 || clean.length === 13;
    return isRightLength && !isNaN(clean);

}

export function isNotEmpty(text) {
    return typeof text === 'string' && text.trim().length > 0;
}