import { Stamp } from "../../components/ui.jsx";
import { Fine } from "./Fine.jsx";

// The server also sends a `fine` field. It is ignored on purpose: the client computes its own.
export function ReturnSlip({ result: { memberName, loan } }) {
  return (
    <div className="slip">
      <p>הוחזר מידי {memberName}</p>
      <p>להחזיר עד היה <Stamp date={loan.dueDate} />, הוחזר ביום <Stamp date={loan.returnedAt} /></p>
      <Fine loan={loan} />
    </div>
  );
}
