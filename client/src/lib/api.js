const request = async (path, { method = "GET", body } = {}) => {
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("אין חיבור לשרת. בדקו שהשרת פועל ונסו שוב.");
  }

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message ?? `הבקשה נכשלה (${response.status}). בדקו שהשרת פועל.`);
  }
  return data;
};

const id = encodeURIComponent;

export const api = {
  me: () => request("/auth/me"),
  login: (credentials) => request("/auth/login", { method: "POST", body: credentials }),
  logout: () => request("/auth/logout", { method: "POST" }),

  books: () => request("/books"),
  createBook: (book) => request("/books", { method: "POST", body: book }),
  updateBook: (isbn, book) => request(`/books/${id(isbn)}`, { method: "PUT", body: book }),
  deleteBook: (isbn) => request(`/books/${id(isbn)}`, { method: "DELETE" }),
  bookLoans: (isbn) => request(`/books/${id(isbn)}/loans`),

  createCopy: (bookId) => request("/book-copies", { method: "POST", body: { book: bookId } }),
  setCopyStatus: (barcode, status) => request(`/book-copies/${id(barcode)}`, { method: "PUT", body: { status } }),
  deleteCopy: (barcode) => request(`/book-copies/${id(barcode)}`, { method: "DELETE" }),

  members: () => request("/members"),
  createMember: (member) => request("/members", { method: "POST", body: member }),
  updateMember: (memberId, member) => request(`/members/${id(memberId)}`, { method: "PUT", body: member }),
  deleteMember: (memberId) => request(`/members/${id(memberId)}`, { method: "DELETE" }),
  memberLoans: (memberId) => request(`/members/${id(memberId)}/loans`),

  borrow: (loan) => request("/loans", { method: "POST", body: loan }),
  returnCopy: (barcode) => request(`/book-copies/${id(barcode)}/return`, { method: "POST" }),
};
