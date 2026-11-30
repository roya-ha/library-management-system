import { generateId } from "../../utils/idGenerator.js";

export function placeReservation(
    memberId,
    bookId,
    members,
    books,
    reservations
) {
    //Find the member
    const member = members.find(member => member.id === memberId);
    if (!member || member.status !== "active") {
        return {
            success: false,
            message: "Member not found or inactive."
        };
    }
}
