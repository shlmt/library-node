export function CopyOptions({ id, books, status }) {
  return (
    <datalist id={id}>
      {books.flatMap((book) =>
        book.copies
          .filter((copy) => copy.status === status)
          .map((copy) => <option key={copy._id} value={copy._id}>{book.title}</option>),
      )}
    </datalist>
  );
}
