import { useCallback, useEffect, useState } from "react";
import { api } from "./api.js";

/** Shared books and members, plus a single way to run actions and report their outcome. */
export function useLibrary() {
  const [data, setData] = useState({ books: [], members: [], version: 0 });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const reload = useCallback(async () => {
    const [books, members] = await Promise.all([api.books(), api.members()]);
    setData(({ version }) => ({ books, members, version: version + 1 }));
  }, []);

  const fail = (error) => setNotice({ kind: "error", text: error.message });

  useEffect(() => {
    reload().catch(fail).finally(() => setLoading(false));
  }, [reload]);

  /** Returns true when the action succeeded. An action may return false to cancel. */
  const run = async (action, successText) => {
    setBusy(true);
    setNotice(null);
    try {
      if ((await action()) === false) return false;
      await reload();
      if (successText) setNotice({ kind: "success", text: successText });
      return true;
    } catch (error) {
      fail(error);
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { ...data, loading, busy, notice, run, clearNotice: () => setNotice(null) };
}
