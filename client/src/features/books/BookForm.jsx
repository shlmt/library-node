import { useState } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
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
        <Field key={name} label={label}><InputText dir="auto" {...bind(name)} /></Field>
      ))}
      <Field label="מסת״ב (ISBN)"><InputText dir="ltr" {...bind("isbn")} disabled={Boolean(book)} /></Field>
      <Field label="קטגוריה">
        <select {...bind("category")}>
          {!known && <option>{values.category}</option>}
          {CATEGORIES.map(({ name }) => <option key={name}>{name}</option>)}
        </select>
      </Field>
      <Button type="submit" className="primary" disabled={busy}>{submitLabel}</Button>
    </form>
  );
}
