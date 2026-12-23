import { useState } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Field } from "../../components/ui.jsx";
import { useReturn } from "../loans/useReturn.js";
import { ReturnSlip } from "../loans/ReturnSlip.jsx";
import { CopyOptions } from "./CopyOptions.jsx";

export function ReturnForm({ library }) {
  const [barcode, setBarcode] = useState("");
  const { result, giveBack } = useReturn(library);

  const submit = async (e) => {
    e.preventDefault();
    if (await giveBack(barcode.trim())) setBarcode("");
  };

  return (
    <>
      <form className="form" onSubmit={submit}>
        <Field label="ברקוד העותק">
          <InputText dir="ltr" required list="loaned-copies" value={barcode} onChange={(e) => setBarcode(e.target.value)} />
        </Field>
        <CopyOptions id="loaned-copies" books={library.books} status="loaned" />
        <Button type="submit" className="primary" disabled={library.busy}>החזרה</Button>
      </form>
      {result && <ReturnSlip result={result} />}
    </>
  );
}
