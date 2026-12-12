import { ask, closeInput } from "./utils/input.js";
import { login, logout } from "./auth.js";

import { memberMenu } from "./modules/members/memberMenu.js";
import { bookMenu } from "./modules/books/bookMenu.js";
import { loanMenu } from "./modules/loans/loanMenu.js";
import { reservationMenu } from "./modules/reservations/reservationMenu.js";
import { fineMenu } from "./modules/fines/fineMenu.js";
import { reportMenu } from "./modules/reports/reportMenu.js";

function showMenu() {
    console.log("\n=====================================");
    console.log("      Library Management system");
    console.log("=====================================");
    console.log("1. Member Management");
    console.log("2. Book Catalog");   
    console.log("3. Loan Management");   
    console.log("4. Reservations");   
    console.log("5. Fines");
    console.log("6. Reports");  
    console.log("0. Exit");   
}

async function librarianLogin() {
    let attempts = 3;

    while (attempts > 0) {
        console.log("=====================================");
        console.log("           Librarian Login");
        console.log("=====================================");

        const username = await ask("Username: ");
        const password = await ask("Password: ");

        const result = login(username, password);

        if(result.ok) {
            console.log("\n" + result.message);
            return true;
        }

        attempts -= 1;
        
        console.log("\n" + result.message);
        console.log(`Attempts remaining: ${attempts}`);
        console.log("");
    }

    console.log("Too many failed attempts. Access denied.");
    return false;
}

async function main() {
    try {
        const loggedIn = await librarianLogin();

        if(!loggedIn) {
            return;
        }

        let running = true;

        while(running) {
            showMenu();

            const choice = await ask("\nChoose an option: ");

            switch(choice) {
                case "1":
                    await memberMenu(ask);
                    break;

                case"2":
                    await bookMenu(ask);
                    break;

                case"3":
                    await loanMenu(ask);
                    break;

                case"4":
                    await reservationMenu(ask);
                    break;

                case"5":
                    await fineMenu(ask);
                    break;

                case"6":
                    await reportMenu(ask);
                    break;

                case"0":
                    logout();
                    running = false;
                    break;

                default:
                    console.log("Invalid choice. Try again.");
            }
        }

        console.log("\nGoodbye!");
    } catch(error) {
        console.log("An error occurred: ", error.message);
    } finally {
        closeInput();
    }
}

main();