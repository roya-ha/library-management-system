import {
    addMember,
    getAllMembers,
    getMemberById,
    updateMember,
    deactivateMember,
    activateMember,
    searchMembers,
    filterMembersByStatus
} from "./memberService.js";

export async function memberMenu(ask) {
    let back = false;

    while (!back) {
        console.log("=====================================");
        console.log("          Member Management");
        console.log("=====================================");
        console.log("1. Register new member");
        console.log("2. Show all members");
        console.log("3. Search member");
        console.log("4. Update member");
        console.log("5. Deactivate member");
        console.log("6. Activate member");
        console.log("7. Filter members by status");
        console.log("0. Back to main menu");

        const choice = await ask("Choose an option: ");

        if (choice === "1") {
            const fullName = await ask("Full name: ");
            const phone = await ask("Phone: ");
            const email = await ask("Email: ");

            const result = addMember({ fullName, phone, email });

            console.log(result.message);

        } else if (choice === "2") {
            const members = getAllMembers();

            if (members.length === 0) {
                console.log("No members found.");
            } else {
                console.table(members);
            }

        } else if (choice === "3") {
            const searchText = await ask(
                "Enter member ID, name, or phone: "
            );

            const results = searchMembers(searchText);

            if (results.length === 0) {
                console.log("No matching members found.");
            } else {
                console.table(results);
            }

        } else if (choice === "4") {
            const id = await ask("Enter member ID: ");

            const member = getMemberById(id);

            if (!member) {
                console.log("Member not found.");
            } else {
                console.log("Leave a field empty to keep its current value.");

                const fullName = await ask(
                    `Full name (${member.fullName}): `
                );

                const phone = await ask(
                    `Phone (${member.phone}): `
                );

                const email = await ask(
                    `Email (${member.email}): `
                );

                const result = updateMember(id, {
                    fullName: fullName || member.fullName,
                    phone: phone || member.phone,
                    email: email || member.email
                });

                console.log(result.message);
            }

        } else if (choice === "5") {
            const id = await ask("Enter member ID: ");

            const result = deactivateMember(id);

            console.log(result.message);

        } else if (choice === "6") {
            const id = await ask("Enter member ID: ");

            const result = activateMember(id);

            console.log(result.message);

        } else if (choice === "7") {
            console.log("\n1. Active members");
            console.log("2. Inactive members");

            const statusChoice = await ask("Choose status: ");

            let status;

            if (statusChoice === "1") {
                status = "active";
            } else if (statusChoice === "2") {
                status = "inactive";
            } else {
                console.log("Invalid status choice.");
                continue;
            }

            const members = filterMembersByStatus(status);

            if (members.length === 0) {
                console.log("No members found.");
            } else {
                console.table(members);
            }

        } else if (choice === "0") {
            back = true;

        } else {
            console.log("Invalid choice. Please try again.");
        }
    }
}