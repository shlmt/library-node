import { useState } from "react";
import { Button } from "primereact/button";
import { api } from "../../lib/api.js";
import { matches } from "../../lib/catalog.js";
import { Index } from "../../components/Index.jsx";
import { MemberDetails } from "./MemberDetails.jsx";
import { MemberForm } from "./MemberForm.jsx";

const NEW = "new";

const toRow = (member) => ({
  key: member._id,
  mark: <span className="initial" aria-hidden="true">{member.name.charAt(0)}</span>,
  title: member.name,
  subtitle: `מנוי ${member.membershipNumber}`,
  meta: member.isActive ? "" : "לא פעיל",
});

export function MembersPage({ library, selected, go }) {
  const [query, setQuery] = useState("");
  const member = library.members.find((item) => item._id === selected);
  const visible = library.members.filter((item) => matches(query, item.name, item.membershipNumber));

  const createMember = async (values) => {
    let created;
    const ok = await library.run(async () => (created = await api.createMember(values)), `${values.name}: הרישום נשמר`);
    if (ok) go("members", created._id);
  };

  return (
    <>
      <Index
        title="קוראים"
        addLabel="קורא חדש"
        onAdd={() => go("members", NEW)}
        query={query}
        onQuery={setQuery}
        searchLabel="חיפוש לפי שם או מספר מנוי"
        items={visible.map(toRow)}
        selected={selected}
        onSelect={(id) => go("members", id)}
        emptyText="לא נמצאו קוראים. נסו חיפוש אחר או רשמו קורא חדש."
      />

      <section className="leaf details">
        {selected && <Button className="quiet back" onClick={() => go("members")}>חזרה לרשימה</Button>}
        {selected === NEW && (
          <>
            <h2>קורא חדש</h2>
            <MemberForm busy={library.busy} submitLabel="רישום הקורא" onSubmit={createMember} />
          </>
        )}
        {member && <MemberDetails key={member._id} member={member} library={library} go={go} />}
        {!member && selected !== NEW && <p className="empty">בחרו קורא מהרשימה כדי לראות אילו ספרים בהשאלה.</p>}
      </section>
    </>
  );
}
