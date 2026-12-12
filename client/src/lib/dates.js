const formatter = new Intl.DateTimeFormat("he-IL", { day: "numeric", month: "numeric", year: "2-digit" });

export const formatDate = (value) => formatter.format(new Date(value));

const startOfDay = (value) => new Date(value).setHours(0, 0, 0, 0);

export const isLate = (loan) => startOfDay(loan.returnedAt ?? new Date()) > startOfDay(loan.dueDate);
