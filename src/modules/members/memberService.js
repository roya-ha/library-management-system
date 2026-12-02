export function getAllMembers() {
  return members;
}

export function getMemberById(id) {
  return members.find(m => m.id === id) || null;
}