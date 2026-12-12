import {
    placeReservation,
    getAllReservations,
    getQueueForBook,
    getReservationsOfMember,
    cancelReservation
} from "./reservationService.js";

export async function reservationMenu(ask) {
    let back = false;
    
    while (!back) {
        console.log("\n======================================");
        console.log("             Reservations");
        console.log("======================================");
        console.log("1. Place a reservation");
        console.log("2. Show all reservations");
        console.log("3. Show book reservation queue");
        console.log("4. Show member reservations");
        console.log("5. Cancel reservation");
        console.log("0. Back to main menu");

        const choice = await ask("\nChoose an option: ");

        if (choice === "1") {
            const memberId = await ask("\nEnter member ID: ");
            const bookId = await ask("Enter book ID: ");

            const result = placeReservation(memberId, bookId);

            console.log("\n" + result.message);

        } else if (choice === "2") {
            const reservations = getAllReservations();
            
            if (reservations.length === 0) {
                console.log("\nNo reservations found.");
            } else {
                console.table(reservations);
            }

        } else if (choice === "3") {
            const bookId = await ask("\nEnter book ID: ");

            const queue = getQueueForBook(bookId);

            if (queue.length === 0) {
                console.log("\nNo reservations in the queue.");
            } else {
                console.table(queue);
            }

        } else if (choice === "4") {
            const memberId = await ask("\nEnter member ID: ");
         
            const reservations = getReservationsOfMember(memberId);
        
            if (reservations.length === 0) {
                console.log("\nNo reservations found.");
            } else {
                console.table(reservations);
            }
            
        } else if (choice === "5") {
            const reservationId = await ask("\nEnter reservation ID: ");

            const result = cancelReservation(reservationId);

            console.log("\n" + result.message);

        } else if (choice === "0") {
            back = true;

        } else {
            console.log("\nInvalid choice. Please try again.");
        }

    } 
}