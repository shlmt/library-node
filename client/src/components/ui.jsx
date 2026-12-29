import { categoryOf } from "../lib/catalog.js";
import { formatDate } from "../lib/dates.js";
import { Button } from "primereact/button";

export function Sticker({ category }) {
  const { digit, color } = categoryOf(category);
  return (
    <span className="sticker" style={{ background: color }} title={category} aria-hidden="true">
      {digit}
    </span>
  );
}

export function Stamp({ date, late = false }) {
  return <time className={late ? "stamp late" : "stamp"} dateTime={date}>{formatDate(date)}</time>;
}

export function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function ConfirmButton({ question, onConfirm, children, ...props }) {
  return (
    <Button type="button" className="danger" onClick={() => window.confirm(question) && onConfirm()} {...props}>
      {children}
    </Button>
  );
}
