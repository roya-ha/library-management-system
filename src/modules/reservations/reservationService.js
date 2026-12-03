import { idGenerator } from "../../utils/idGenerator.js";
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
