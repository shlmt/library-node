const normalize = (value) => value.trim().toLowerCase();

/** Finds the reader meant by free text: a membership number, a full name, or a part of one name only. */
export function matchMember(members, text) {
  const query = normalize(text);
  if (!query) return { member: null, hint: "" };

  const byNumber = members.filter((m) => normalize(m.membershipNumber) === query);
  const byName = members.filter((m) => normalize(m.name) === query);
  const byPart = members.filter((m) => normalize(m.name).includes(query));
  const found = [byNumber, byName, byPart].find((list) => list.length > 0) ?? [];

  if (found.length === 0) return { member: null, hint: "לא נמצא קורא כזה" };
  if (found.length > 1) return { member: null, hint: "יש כמה קוראים מתאימים. הקלידו מספר מנוי" };

  const [member] = found;
  if (!member.isActive) return { member: null, hint: `המנוי של ${member.name} לא פעיל` };
  return { member, hint: `נבחר: ${member.name}, מנוי ${member.membershipNumber}` };
}
