import { useCallback, useEffect, useState } from "react";
import { api } from "./api.js";

/** Tracks the logged-in admin session: who's in, a login/logout action, and the login error. */
export function useAuth() {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.me().then(setAdmin).catch(() => setAdmin(null)).finally(() => setChecking(false));
  }, []);

  const login = useCallback(async (email, password) => {
    setBusy(true);
    setError("");
    try {
      setAdmin(await api.login({ email, password }));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await api.logout().catch(() => {});
    setAdmin(null);
  }, []);

  return { admin, checking, busy, error, login, logout, clearError: () => setError("") };
}
