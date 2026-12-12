/**
 * חישוב קנס על איחור בהחזרת ספר — תרגיל למימוש.
 *
 * @param {object} loan השאלה כפי שהשרת מחזיר אותה:
 *   { bookCategory: string, loanDate: string, dueDate: string, returnedAt: string | null }
 * @param {Date} [today] התאריך לחישוב כשהספר טרם הוחזר.
 * @returns {number | null} סכום הקנס בשקלים, או null כל עוד החישוב לא מומש.
 */
export function calculateFine(loan, today = new Date()) {
  // TODO (תרגיל): לממש את חישוב הקנס.
  return null;
}
