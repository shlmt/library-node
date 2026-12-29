import { useState } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { borrowCopy } from "../../lib/borrow.js";
import { matchMember } from "../../lib/matchMember.js";
import { Field } from "../../components/ui.jsx";
import { MemberInput } from "../../components/MemberInput.jsx";
import { CopyOptions } from "./CopyOptions.jsx";

export function BorrowForm({ library }) {
  const [memberText, setMemberText] = useState("");
  const [barcode, setBarcode] = useState("");

  const { member, hint } = matchMember(library.members, memberText);

  const submit = async (e) => {
    e.preventDefault();
    if (!member) return;
    const code = barcode.trim();
    const ok = await library.run(() => borrowCopy(member, code), `עותק ${code} הושאל אל ${member.name}`);
    if (ok) setBarcode("");
  };

  return (
    <form className="form" onSubmit={submit}>
      <Field label="קורא">
        <MemberInput members={library.members} value={memberText} onChange={setMemberText} hint={hint} />
      </Field>
      <Field label="ברקוד העותק">
        <InputText dir="ltr" required list="available-copies" value={barcode} onChange={(e) => setBarcode(e.target.value)} />
      </Field>
      <CopyOptions id="available-copies" books={library.books} status="available" />
      <Button type="submit" className="primary" disabled={!member || library.busy}>השאלה</Button>
    </form>
  );
}
