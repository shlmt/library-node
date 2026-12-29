import { useState } from "react";
import { Button } from "primereact/button";
import { api } from "../../lib/api.js";
import { CATEGORIES, matches } from "../../lib/catalog.js";
import { Index } from "../../components/Index.jsx";
import { Sticker } from "../../components/ui.jsx";
import { BookDetails } from "./BookDetails.jsx";
import { BookForm } from "./BookForm.jsx";

const NEW = "new";

const toRow = (book) => {
  const available = book.copies.filter((copy) => copy.status === "available").length;
  return {
    key: book.isbn,
    mark: <Sticker category={book.category} />,
    title: book.title,
    subtitle: book.author,
    meta: `${available} זמינים מתוך ${book.copies.length}`,
  };
};

export function BooksPage({ library, selected, go }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const book = library.books.find((item) => item.isbn === selected);

  const visible = library.books.filter(
    (item) =>
      (!category || item.category === category) &&
      matches(query, item.title, item.author, item.isbn, ...item.copies.map((copy) => copy._id)),
  );

  const createBook = async (values) => {
    const ok = await library.run(() => api.createBook(values), `"${values.title}" נוסף לקטלוג`);
    if (ok) go("books", values.isbn.trim());
  };

  return (
    <>
      <Index
        title="ספרים"
        addLabel="ספר חדש"
        onAdd={() => go("books", NEW)}
        query={query}
        onQuery={setQuery}
        searchLabel="חיפוש לפי שם, מחבר, מסת״ב או ברקוד"
        filters={
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="סינון לפי קטגוריה">
            <option value="">כל הקטגוריות</option>
            {CATEGORIES.map(({ name }) => <option key={name}>{name}</option>)}
          </select>
        }
        items={visible.map(toRow)}
        selected={selected}
        onSelect={(isbn) => go("books", isbn)}
        emptyText="לא נמצאו ספרים. נסו חיפוש אחר או הוסיפו ספר חדש."
      />

      <section className="leaf details">
        {selected && <Button className="quiet back" onClick={() => go("books")}>חזרה לרשימה</Button>}
        {selected === NEW && (
          <>
            <h2>ספר חדש</h2>
            <BookForm busy={library.busy} submitLabel="הוספת הספר" onSubmit={createBook} />
          </>
        )}
        {book && <BookDetails key={book.isbn} book={book} library={library} go={go} />}
        {!book && selected !== NEW && <p className="empty">בחרו ספר מהרשימה כדי לראות עותקים והשאלות.</p>}
      </section>
    </>
  );
}
