import { api } from "./api.js";

/** Borrows a copy, asking first when the reader already holds the maximum. Resolves to false if cancelled. */
export async function borrowCopy(member, barcode) {
  try {
    return await api.borrow({ memberId: member._id, barcode });
  } catch (error) {
    if (!error.message.includes("loan limit")) throw error;

    const limit = member.membershipType.maxBooks;
    if (!window.confirm(`המנוי של ${member.name} כבר הגיע למכסה (${limit} ספרים). להשאיל בכל זאת?`)) return false;
    return api.borrow({ memberId: member._id, barcode, overrideLimit: true });
  }
}
