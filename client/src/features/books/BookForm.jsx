import { useState } from "react";
import { CATEGORIES } from "../../lib/catalog.js";
import { Field } from "../../components/ui.jsx";

const EMPTY = { title: "", author: "", publisher: "", isbn: "", category: CATEGORIES[0].name };
const TEXT_FIELDS = [
  ["title", "שם הספר"],
  ["author", "מחבר"],
  ["publisher", "הוצאה"],
];

export function BookForm({ book, busy, submitLabel, onSubmit }) {
  const [values, setValues] = useState(() =>
    book ? Object.fromEntries(Object.keys(EMPTY).map((key) => [key, book[key]])) : EMPTY,
  );
  const bind = (name) => ({
    value: values[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
    required: true,
  });
  const known = CATEGORIES.some(({ name }) => name === values.category);

  const submit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form className="form" onSubmit={submit}>
      {TEXT_FIELDS.map(([name, label]) => (
        <Field key={name} label={label}><input dir="auto" {...bind(name)} /></Field>
      ))}
      <Field label="מסת״ב (ISBN)"><input dir="ltr" {...bind("isbn")} disabled={Boolean(book)} /></Field>
      <Field label="קטגוריה">
        <select {...bind("category")}>
          {!known && <option>{values.category}</option>}
          {CATEGORIES.map(({ name }) => <option key={name}>{name}</option>)}
        </select>
      </Field>
      <button className="primary" disabled={busy}>{submitLabel}</button>
    </form>
  );
}
