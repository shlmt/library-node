import { useState } from "react";
import { Button } from "primereact/button";
import { api } from "../../lib/api.js";
import { borrowCopy } from "../../lib/borrow.js";
import { NEXT_STATUSES, STATUS_LABELS } from "../../lib/catalog.js";
import { isLate } from "../../lib/dates.js";
import { matchMember } from "../../lib/matchMember.js";
import { ConfirmButton, Stamp } from "../../components/ui.jsx";
import { MemberInput } from "../../components/MemberInput.jsx";

export function CopyRow({ copy, loan, memberName, onReturn, library, go }) {
  const [memberText, setMemberText] = useState("");
  const { member, hint } = matchMember(library.members, memberText);
  // A copy with an open loan may only be marked lost; anything else goes through a return.
  const options = (NEXT_STATUSES[copy.status] ?? []).filter((status) => !loan || status === "lost");

  const lend = async () => {
    if (await library.run(() => borrowCopy(member, copy._id), `עותק ${copy._id} הושאל אל ${member.name}`)) setMemberText("");
  };

  const changeStatus = (status) =>
    library.run(() => api.setCopyStatus(copy._id, status), `עותק ${copy._id} סומן: ${STATUS_LABELS[status]}`);

  const remove = () => library.run(() => api.deleteCopy(copy._id), "העותק נמחק");

  return (
    <li className="copy">
      <bdi dir="ltr" className="barcode">{copy._id}</bdi>
      <span className={`status ${copy.status}`}>{STATUS_LABELS[copy.status]}</span>

      {options.length > 0 && (
        <select value="" disabled={library.busy} onChange={(e) => changeStatus(e.target.value)} aria-label={`שינוי מצב לעותק ${copy._id}`}>
          <option value="" disabled>שינוי מצב</option>
          {options.map((status) => <option key={status} value={status}>{STATUS_LABELS[status]}</option>)}
        </select>
      )}

      {loan ? (
        <div className="copy-action">
          <span>
            אצל <Button className="link" onClick={() => go("members", loan.member)}>{memberName(loan.member)}</Button> עד
          </span>
          <Stamp date={loan.dueDate} late={isLate(loan)} />
          <Button className="primary" disabled={library.busy} onClick={() => onReturn(copy._id)}>החזרה</Button>
        </div>
      ) : (
        <div className="copy-action">
          {copy.status === "available" && (
            <>
              <MemberInput members={library.members} value={memberText} onChange={setMemberText} hint={hint} label={`קורא להשאלת עותק ${copy._id}`} />
              <Button className="primary" disabled={!member || library.busy} onClick={lend}>השאלה</Button>
            </>
          )}
          <ConfirmButton question={`למחוק את עותק ${copy._id}?`} disabled={library.busy} onConfirm={remove}>
            מחיקה
          </ConfirmButton>
        </div>
      )}
    </li>
  );
}
