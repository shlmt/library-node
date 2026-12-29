import { useId } from "react";
import { InputText } from "primereact/inputtext";

/** Free-text reader field with suggestions; shows who was recognized. */
export function MemberInput({ members, value, onChange, hint, label }) {
  const listId = useId();

  return (
    <span className="member-input">
      <InputText
        dir="auto"
        required
        autoComplete="off"
        list={listId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="שם או מספר מנוי"
        aria-label={label}
      />
      <datalist id={listId}>
        {members.filter((m) => m.isActive).map((m) => (
          <option key={m._id} value={m.membershipNumber}>{m.name}</option>
        ))}
      </datalist>
      <span className="hint" role="status">{hint}</span>
    </span>
  );
}
