import { useState } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Textarea } from "primereact/textarea";
import { Field } from "../../components/ui.jsx";

export function MemberForm({ member, busy, submitLabel, onSubmit }) {
  const [values, setValues] = useState(() => ({
    name: member?.name ?? "",
    membershipNumber: member?.membershipNumber ?? "",
    typeName: member?.membershipType.name ?? "רגיל",
    maxBooks: member?.membershipType.maxBooks ?? 5,
    isActive: member?.isActive ?? true,
    note: member?.note ?? "",
  }));
  const set = (name, value) => setValues({ ...values, [name]: value });
  const bind = (name) => ({ value: values[name], onChange: (e) => set(name, e.target.value) });

  const submit = (e) => {
    e.preventDefault();
    const { typeName, maxBooks, ...rest } = values;
    onSubmit({ ...rest, membershipType: { name: typeName, maxBooks: Number(maxBooks) } });
  };

  return (
    <form className="form" onSubmit={submit}>
      <Field label="שם"><InputText dir="auto" required {...bind("name")} /></Field>
      <Field label="מספר מנוי"><InputText dir="ltr" required {...bind("membershipNumber")} /></Field>
      <Field label="סוג מנוי"><InputText dir="auto" required {...bind("typeName")} /></Field>
      <Field label="מספר ספרים מרבי"><InputText type="number" min="0" required {...bind("maxBooks")} /></Field>
      <Field label="הערה"><Textarea dir="auto" rows="2" {...bind("note")} /></Field>
      <label className="check">
        <input type="checkbox" checked={values.isActive} onChange={(e) => set("isActive", e.target.checked)} />
        מנוי פעיל
      </label>
      <Button type="submit" className="primary" disabled={busy}>{submitLabel}</Button>
    </form>
  );
}
