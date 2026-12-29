import { useState } from "react";
import { Button } from "primereact/button";
import { api } from "../../lib/api.js";
import { useLoans } from "../../lib/useLoans.js";
import { ConfirmButton } from "../../components/ui.jsx";
import { LoanList } from "../loans/LoanList.jsx";
import { ReturnSlip } from "../loans/ReturnSlip.jsx";
import { useReturn } from "../loans/useReturn.js";
import { MemberForm } from "./MemberForm.jsx";

export function MemberDetails({ member, library, go }) {
  const [editing, setEditing] = useState(false);
  const { loans, loading, error } = useLoans(api.memberLoans, member._id, library.version);
  const { result, giveBack } = useReturn(library);
  const active = loans.filter((loan) => !loan.returnedAt);
  const past = loans.filter((loan) => loan.returnedAt);

  const save = async (values) => {
    if (await library.run(() => api.updateMember(member._id, values), "הפרטים נשמרו")) setEditing(false);
  };

  const remove = async () => {
    if (await library.run(() => api.deleteMember(member._id), `${member.name}: הרישום נמחק`)) go("members");
  };

  const describe = (loan) => (
    <span>
      <Button className="link" onClick={() => go("books", loan.book)}>
        {library.books.find((book) => book.isbn === loan.book)?.title ?? loan.book}
      </Button>
      , עותק <bdi dir="ltr">{loan.bookCopy}</bdi>
    </span>
  );

  return (
    <>
      <h2><bdi>{member.name}</bdi></h2>
      <p>
        מנוי {member.membershipNumber}, {member.isActive ? "פעיל" : "לא פעיל"}. סוג מנוי: {member.membershipType.name}, עד {member.membershipType.maxBooks} ספרים.
      </p>
      {member.note && <p className="note" dir="auto">{member.note}</p>}

      <div className="actions">
        <Button onClick={() => setEditing(!editing)}>{editing ? "ביטול העריכה" : "עריכת פרטים"}</Button>
        <ConfirmButton
          question={`למחוק את הרישום של ${member.name}?`}
          onConfirm={remove}
          disabled={library.busy || loading || Boolean(error) || active.length > 0}
          title={active.length > 0 ? "יש להחזיר קודם את כל הספרים" : undefined}
        >
          מחיקת הקורא
        </ConfirmButton>
      </div>
      {editing && <MemberForm member={member} busy={library.busy} submitLabel="שמירת השינויים" onSubmit={save} />}

      {result && <ReturnSlip result={result} />}
      {error && <p className="empty">{error}</p>}
      {!error && !loading && (
        <>
          <h3>ספרים בהשאלה ({active.length})</h3>
          <LoanList
            loans={active}
            describe={describe}
            emptyText="אין ספרים בהשאלה."
            action={(loan) => <Button className="primary" disabled={library.busy} onClick={() => giveBack(loan.bookCopy)}>החזרה</Button>}
          />
          <h3>השאלות קודמות</h3>
          <LoanList loans={past} describe={describe} emptyText="עדיין אין השאלות קודמות." />
        </>
      )}
    </>
  );
}
