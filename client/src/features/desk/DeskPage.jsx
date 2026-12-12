import { BorrowForm } from "./BorrowForm.jsx";
import { ReturnForm } from "./ReturnForm.jsx";

export function DeskPage({ library }) {
  return (
    <>
      <section className="leaf">
        <h2>השאלה</h2>
        <BorrowForm library={library} />
      </section>
      <section className="leaf">
        <h2>החזרה</h2>
        <ReturnForm library={library} />
      </section>
    </>
  );
}
