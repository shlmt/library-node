import { useState } from "react";
import { api } from "../../lib/api.js";

/** Returns a copy and keeps the server's answer so it can be shown as a slip. */
export function useReturn(library) {
  const [result, setResult] = useState(null);

  const giveBack = (barcode) => {
    setResult(null);
    return library.run(async () => setResult(await api.returnCopy(barcode)), `עותק ${barcode} הוחזר`);
  };

  return { result, giveBack };
}
