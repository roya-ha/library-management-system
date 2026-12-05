import { generateId } from "../../utils/idGenerator.js";
import { getToday } from "../../utils/dateHelper.js";
import { readData, writeData } from "../../utils/fileManager.js";
import { getMemberById } from "../members/memberService.js";
import { getBookById, isBookAvailable } from "../books/bookService.js";

function loadReservations() {
    return readData("reservations.json");
}

function saveReservations(list) {
    writeData("reservations.json", list);
}

export function placeReservation(memberId, bookId) {
    const member = getMemberById(memberId);

    if (!member || member.status !== "active") {
        return {
            ok: false,
            message: "Member not found or inactive"
        };
    }

    if (!getBookById(bookId)) {
        return {
            ok: false,
            message: "Book not found"
        };
    }

    if (isBookAvailable(bookId)) {
        return {
            ok: false,
            message: "A copy is available. Borrow it instead."
        };
    }

    const list = loadReservations();

    const alreadyReserved = list.some(
        (r) => r.memberId === memberId && r.bookId === bookId &&
        (r.status === "waiting" || r.status === "ready")
    );

    if (alreadyReserved) {
        return {
            ok: false,
            message: "You have already reserved this book."
        };
    }

    const reservation = {
        id: generateId("RES", list),
        memberId,
        bookId,
        reservationDate: getToday(),
        status: "waiting"   
    };

    list.push(reservation);

    saveReservations(list);

    const position = getQueueForBook(bookId).length;

    return {
        ok: true,
        message: "Reserved. Your position in the queue is " + position,
        data: reservation
    };
}

export function getAllReservations() {
    return loadReservations();
}

export function getQueueForBook(bookId) {
    return loadReservations().filter(
        (r) => r.bookId === bookId && r.status === "waiting"
    );
}

export function getReservationsOfMember(memberId) {
    return loadReservations().filter(
        (r) => r.memberId === memberId
    );
}

export function fulfillReservation(bookId) {
    const list = loadReservations();

    const first = list.find(
        (r) => r.bookId === bookId && r.status === "waiting"
    );

    if (!first) {
        return null;
    }

    first.status = "ready";

    saveReservations(list);

    return first;
}

export function completeReservation(memberId, bookId) {
    const list = loadReservations();

    const reservation = list.find(
        (r) => r.memberId === memberId &&
         r.bookId === bookId &&
         r.status === "ready"
    );

    if (!reservation) {
        return {
            ok: false,
            message: "Ready reservation not found",
        };
    }

    reservation.status = "completed";

    saveReservations(list);

    return {
        ok: true,
        message: "Reservation completed",
        data: reservation
    };
}

export function cancelReservation(reservationId) {
    const list = loadReservations();

    const reservation = list.find(
        (r) => r.id === reservationId
    );

    if (!reservation) {
        return {
            ok: false,
            message: "Reservation not found"
        };
    }

    if (reservation.status === "canceled" || reservation.status === "completed") {
        return {
            ok: false,
            message: "This reservation cannot be canceled"
        };
    }

    const previousStatus = reservation.status;
    reservation.status = "canceled";
    saveReservations(list);

    if (previousStatus === "ready") {
        fulfillReservation(reservation.bookId);
    }

    return {
        ok: true,
        message: "Reservation canceled successfully",
        data: reservation
    };
}