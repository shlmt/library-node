import { useEffect, useState } from "react";

/** Loads a loan list and reloads it whenever the library data changes. */
export function useLoans(fetchLoans, key, version) {
  const [state, setState] = useState({ key: null, loans: [], error: null });

  useEffect(() => {
    let cancelled = false;
    fetchLoans(key)
      .then((loans) => !cancelled && setState({ key, loans, error: null }))
      .catch((error) => !cancelled && setState({ key, loans: [], error: error.message }));
    return () => {
      cancelled = true;
    };
  }, [fetchLoans, key, version]);

  const current = state.key === key;
  return { loans: current ? state.loans : [], error: current ? state.error : null, loading: !current };
}
