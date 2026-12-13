import { getLoansOfMember } from "../loans/loanService.js";
import {
  addMember,
  getMemberById,
  updateMember,
  deactivateMember,
  activateMember,
  searchMembers,
  filterMembersByStatus,
  getPaginatedMembers,
} from "./memberService.js";

export async function memberMenu(ask) {
  let back = false;

  while (!back) {
    console.log("\n=====================================");
    console.log("          Member Management");
    console.log("=====================================");
    console.log("1. Register new member");
    console.log("2. Show all members");
    console.log("3. Search member");
    console.log("4. Update member");
    console.log("5. Deactivate member");
    console.log("6. Activate member");
    console.log("7. Filter members by status");
    console.log("8. View full member profile");
    console.log("0. Back to main menu");
    console.log("=====================================");

    const choice = await ask("Choose an option: ");

    if (choice === "1") {
      const fullName = await ask("\nFull name: ");
      const phone = await ask("Phone: ");
      const email = await ask("Email: ");

      const result = addMember({ fullName, phone, email });

      console.table([result.data]);
      console.log(result.message);
    } else if (choice === "2") {
      let page = 1;
      let viewingPage = true;

      while (viewingPage) {
        const result = getPaginatedMembers(page, 5);

        if (result.totalItems === 0) {
          console.log("\nNo members found.");
          break;
        }

        console.log(
          `\n--- Members (page ${result.currentPage} of ${result.totalPages} | Total: ${result.totalItems}) ---`,
        );
        console.table(result.items);

        const nav = await ask("\nEnter [n] Next, [p] Previous, or [0] Back: ");
        const action = nav.trim().toLowerCase();

        if (action === "n" && result.currentPage < result.totalPages) {
          page++;
        } else if (action === "p" && result.currentPage > 1) {
          page--;
        } else if (action === "0") {
          viewingPage = false;
        } else {
          console.log("\nNo more pages in that direction or invalid key.");
        }
      }
    } else if (choice === "3") {
      const searchText = await ask("\nEnter member ID, name, or phone: ");

      const results = searchMembers(searchText);

      if (results.length === 0) {
        console.log("\nNo matching members found.");
      } else {
        console.table(results);
      }
    } else if (choice === "4") {
      const id = await ask("\nEnter member ID: ");

      const member = getMemberById(id);

      if (!member) {
        console.log("\nMember not found.");
      } else {
        console.log("\nLeave a field empty to keep its current value.");

        const fullName = await ask(`Full name (${member.fullName}): `);

        const phone = await ask(`Phone (${member.phone}): `);

        const email = await ask(`Email (${member.email}): `);

        const result = updateMember(id, {
          fullName: fullName || member.fullName,
          phone: phone || member.phone,
          email: email || member.email,
        });

        console.table([result.data]);
        console.log(result.message);
      }
    } else if (choice === "5") {
      const id = await ask("\nEnter member ID: ");

      const result = deactivateMember(id);

      console.table([result.data]);
      console.log(result.message);
    } else if (choice === "6") {
      const id = await ask("\nEnter member ID: ");

      const result = activateMember(id);

      console.table([result.data]);
      console.log(result.message);
    } else if (choice === "7") {
      console.log("\n1. Active members");
      console.log("2. Inactive members");

      const statusChoice = await ask("\nChoose status: ");

      let status;

      if (statusChoice === "1") {
        status = "active";
      } else if (statusChoice === "2") {
        status = "inactive";
      } else {
        console.log("\nInvalid status choice.");
        continue;
      }

      const members = filterMembersByStatus(status);

      if (members.length === 0) {
        console.log("\nNo members found.");
      } else {
        console.table(members);
      }
    } else if (choice === "8") {
      const id = await ask("\nEnter member ID: ");
      const member = getMemberById(id);

      if (!member) {
        console.log("\nMember not fount.");
      } else {
        console.log("\n--- Member Details ---");
        console.table([member]);

        const loans = getLoansOfMember(id);
        console.log("\n--- Current & Past Loans ---");
        if (loans.length === 0) {
          console.log("No loans found for this member.");
        } else {
          console.table(loans);
        }
      }
    } else if (choice === "0") {
      back = true;
    } else {
      console.log("\nInvalid choice. Please try again.");
    }
  }
}
