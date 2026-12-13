import { generateId } from "../../utils/idGenerator.js";
import { getToday } from "../../utils/dateHelper.js";
import {
  isNotEmpty,
  isValidPhone,
  isValidEmail,
} from "../../utils/validator.js";
import { readData, writeData } from "../../utils/fileManager.js";

function loadMembers() {
  return readData("members.json");
}

function saveMembers(list) {
  writeData("members.json", list);
}

export function getAllMembers() {
  return loadMembers();
}

export function getMemberById(id) {
  const members = loadMembers();

  return members.find((member) => member.id === id) || null;
}

export function addMember(data) {
  if (!isNotEmpty(data.fullName)) {
    return { ok: false, message: "Name is required" };
  }

  if (!isValidPhone(data.phone)) {
    return { ok: false, message: "Phone is not valid" };
  }

  if (!isValidEmail(data.email)) {
    return { ok: false, message: "Email is not valid" };
  }

  const list = loadMembers();

  const phoneExists = list.some((member) => member.phone === data.phone.trim());

  if (phoneExists) {
    return {
      ok: false,
      message: "This phone number is already used",
    };
  }

  const emailExists = list.some((member) => member.email === data.email.trim());

  if (emailExists) {
    return {
      ok: false,
      message: "This email is already used",
    };
  }

  const member = {
    id: generateId("MEM", list),
    fullName: data.fullName.trim(),
    phone: data.phone.trim(),
    email: data.email.trim(),
    status: "active",
    joinedDate: getToday(),
  };

  list.push(member);

  saveMembers(list);

  return {
    ok: true,
    message: "Member added successfully!",
    data: member,
  };
}

export function updateMember(id, data) {
  const list = loadMembers();

  const member = list.find((item) => item.id === id);

  if (!member) {
    return { ok: false, message: "Member not found" };
  }

  if (data.fullName !== undefined) {
    if (!isNotEmpty(data.fullName)) {
      return { ok: false, message: "Name is required" };
    }

    member.fullName = data.fullName.trim();
  }

  if (data.phone !== undefined) {
    if (!isValidPhone(data.phone)) {
      return { ok: false, message: "Phone is not valid" };
    }

    const phoneExists = list.some(
      (item) => item.phone === data.phone.trim() && item.id !== id,
    );

    if (phoneExists) {
      return {
        ok: false,
        message: "This phone number is already used",
      };
    }

    member.phone = data.phone.trim();
  }

  if (data.email !== undefined) {
    if (!isValidEmail(data.email)) {
      return { ok: false, message: "Email is not valid" };
    }

    const emailExists = list.some(
      (item) => item.email === data.email.trim() && item.id !== id,
    );

    if (emailExists) {
      return {
        ok: false,
        message: "This email is already used",
      };
    }

    member.email = data.email.trim();
  }

  saveMembers(list);

  return {
    ok: true,
    message: "Member updated successfully!",
    data: member,
  };
}

export function deactivateMember(id) {
  const list = loadMembers();

  const member = list.find((item) => item.id === id);

  if (!member) {
    return { ok: false, message: "Member not found" };
  }

  if (member.status === "inactive") {
    return { ok: false, message: "Member is already inactive" };
  }

  member.status = "inactive";

  saveMembers(list);

  return {
    ok: true,
    message: "Member deactivated",
    data: member,
  };
}

export function activateMember(id) {
  const list = loadMembers();

  const member = list.find((item) => item.id === id);

  if (!member) {
    return { ok: false, message: "Member not found" };
  }

  if (member.status === "active") {
    return { ok: false, message: "Member is already active" };
  }

  member.status = "active";

  saveMembers(list);

  return {
    ok: true,
    message: "Member activated",
    data: member,
  };
}

export function searchMembers(text) {
  if (!isNotEmpty(text)) {
    return [];
  }

  const word = text.trim().toLowerCase();

  return loadMembers().filter(
    (member) =>
      member.id.toLowerCase() === word ||
      member.fullName.toLowerCase().includes(word) ||
      member.phone.includes(word),
  );
}

export function filterMembersByStatus(status) {
  if (status !== "active" && status !== "inactive") {
    return [];
  }

  return loadMembers().filter((member) => member.status === status);
}

export function getPaginatedMembers(page = 1, pageSize = 5) {
  const members = loadMembers();
  const totalPages = Math.ceil(members.length / pageSize) || 1;
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  return {
    items: members.slice(startIndex, startIndex + pageSize),
    currentPage,
    totalPages,
    totalItems: members.length,
  };
}
