import { calculateFine } from "../../lib/fine.js";

export function Fine({ loan }) {
  const fine = calculateFine(loan);

  if (fine === null) return <span className="fine pending">חישוב הקנס טרם מומש</span>;
  if (fine === 0) return <span className="fine">אין קנס</span>;
  return <span className="fine due">קנס: {fine} ₪</span>;
}
