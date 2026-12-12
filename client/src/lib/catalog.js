// The digit is the first part of each copy's barcode (see the server's bookCopy.repository.js).
export const CATEGORIES = [
  { name: "קומיקס", digit: "1", color: "#ffc83d" },
  { name: "ילדים", digit: "2", color: "#ff9a5c" },
  { name: "מנוקד", digit: "3", color: "#f7a8c4" },
  { name: "נוער", digit: "4", color: "#8ed081" },
  { name: "עיון", digit: "5", color: "#72d5d0" },
  { name: "סיפורת", digit: "6", color: "#9db4ff" },
  { name: "מבוגרים בלבד", digit: "7", color: "#c9a7f5" },
  { name: "מתכונים", digit: "8", color: "#d6e264" },
  { name: "פסיכולוגיה ורפואה", digit: "9", color: "#e3bd8f" },
];

export const categoryOf = (name) =>
  CATEGORIES.find((category) => category.name === name) ?? { name, digit: "0", color: "#d5d9e4" };

export const STATUS_LABELS = {
  new: "חדש",
  available: "זמין",
  loaned: "מושאל",
  underRepair: "בתיקון",
  lost: "אבד",
  outOfStock: "הוצא מהמלאי",
};

// Mirrors the server's allowed transitions, without "loaned": lending goes through a loan.
export const NEXT_STATUSES = {
  new: ["available", "underRepair", "lost", "outOfStock"],
  available: ["underRepair", "lost", "outOfStock"],
  loaned: ["lost"],
  underRepair: ["available", "lost", "outOfStock"],
  lost: ["available", "outOfStock"],
  outOfStock: [],
};

export const matches = (query, ...fields) => {
  const needle = query.trim().toLowerCase();
  return fields.some((field) => String(field).toLowerCase().includes(needle));
};
