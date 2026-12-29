import { useState } from "react";
import { Button } from "primereact/button";
import { api } from "../../lib/api.js";
import { useLoans } from "../../lib/useLoans.js";
import { ConfirmButton, Sticker } from "../../components/ui.jsx";
import { LoanList } from "../loans/LoanList.jsx";
import { ReturnSlip } from "../loans/ReturnSlip.jsx";
import { useReturn } from "../loans/useReturn.js";
import { BookForm } from "./BookForm.jsx";
import { CopyRow } from "./CopyRow.jsx";

export function BookDetails({ book, library, go }) {
  const [editing, setEditing] = useState(false);
  const { loans, loading, error } = useLoans(api.bookLoans, book.isbn, library.version);
  const { result, giveBack } = useReturn(library);
  const memberName = (id) => library.members.find((member) => member._id === id)?.name ?? "קורא שנמחק";

  const save = async (values) => {
    if (await library.run(() => api.updateBook(book.isbn, values), "הפרטים נשמרו")) setEditing(false);
  };

  const remove = async () => {
    if (await library.run(() => api.deleteBook(book.isbn), `"${book.title}" נמחק`)) go("books");
  };

  return (
    <>
      <div className="title-block">
        <Sticker category={book.category} />
        <div>
          <h2><bdi>{book.title}</bdi></h2>
          <p><bdi>{book.author}</bdi>, <bdi>{book.publisher}</bdi></p>
          <p>{book.category}, מסת״ב <bdi dir="ltr">{book.isbn}</bdi></p>
        </div>
      </div>

      <div className="actions">
        <Button onClick={() => setEditing(!editing)}>{editing ? "ביטול העריכה" : "עריכת פרטים"}</Button>
        <ConfirmButton
          question={`למחוק את "${book.title}"?`}
          onConfirm={remove}
          disabled={library.busy || book.copies.length > 0}
          title={book.copies.length > 0 ? "יש למחוק קודם את כל העותקים" : undefined}
        >
          מחיקת הספר
        </ConfirmButton>
      </div>
      {editing && <BookForm book={book} busy={library.busy} submitLabel="שמירת השינויים" onSubmit={save} />}

      <div className="leaf-head">
        <h3>עותקים</h3>
        <Button disabled={library.busy} onClick={() => library.run(() => api.createCopy(book._id), "נוסף עותק חדש")}>
          הוספת עותק
        </Button>
      </div>
      {result && <ReturnSlip result={result} />}
      {book.copies.length === 0 && <p className="empty">עדיין אין עותקים. הוסיפו עותק כדי שאפשר יהיה להשאיל.</p>}
      {error && <p className="empty">{error}</p>}
      {!error && !loading && (
        <>
          <ul className="copies">
            {book.copies.map((copy) => (
              <CopyRow
                key={copy._id}
                copy={copy}
                loan={loans.find((loan) => loan.bookCopy === copy._id && !loan.returnedAt)}
                memberName={memberName}
                onReturn={giveBack}
                library={library}
                go={go}
              />
            ))}
          </ul>

          <h3>היסטוריית השאלות</h3>
          <LoanList
            loans={loans}
            emptyText="הספר עוד לא הושאל."
            describe={(loan) => (
              <span>
                <Button className="link" onClick={() => go("members", loan.member)}>{memberName(loan.member)}</Button>
                , עותק <bdi dir="ltr">{loan.bookCopy}</bdi>
              </span>
            )}
          />
        </>
      )}
    </>
  );
}
