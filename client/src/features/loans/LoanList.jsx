import { isLate } from "../../lib/dates.js";
import { Stamp } from "../../components/ui.jsx";
import { Fine } from "./Fine.jsx";

/** A loan card: what was borrowed, when it is due and when it came back. */
export function LoanList({ loans, describe, action, emptyText }) {
  if (loans.length === 0) return <p className="empty">{emptyText}</p>;

  return (
    <table className="loan-card">
      <thead>
        <tr>
          <th>פרטים</th>
          <th>להחזיר עד</th>
          <th>הוחזר</th>
          {action && <th><span className="sr-only">פעולות</span></th>}
        </tr>
      </thead>
      <tbody>
        {loans.map((loan) => (
          <tr key={loan._id}>
            <td>
              {describe(loan)}
              {isLate(loan) && <Fine loan={loan} />}
            </td>
            <td><Stamp date={loan.dueDate} late={!loan.returnedAt && isLate(loan)} /></td>
            <td>{loan.returnedAt ? <Stamp date={loan.returnedAt} /> : "עדיין לא"}</td>
            {action && <td>{action(loan)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
