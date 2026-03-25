import React, {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { useLocation } from "react-router-dom";

/** Same key as `auth.service.js` — all registered accounts persist here on sign-up. */
const REGISTERED_USERS_KEY = "skilllaunch_users";

function readStoredUser() {
  try {
    return (
      JSON.parse(localStorage.getItem("skilllaunch_current_user")) ||
      JSON.parse(localStorage.getItem("user")) ||
      null
    );
  } catch {
    return null;
  }
}

function readRegisteredUsersFromStorage() {
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Public profile fields only (no password). */
function toPublicUser(record) {
  return {
    name: (record?.name || "").trim() || "User",
    email: (record?.email || "").trim().toLowerCase(),
    role: record?.role || "",
  };
}

export function getProviders() {
  return readRegisteredUsersFromStorage()
    .filter((u) => u?.role === "provider")
    .map(toPublicUser);
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { pathname } = useLocation();
  const [user, setUser] = useState(readStoredUser);

  useLayoutEffect(() => {
    setUser(readStoredUser());
  }, [pathname]);

  const getProvidersFresh = useCallback(() => getProviders(), []);

  const value = useMemo(
    () => ({
      user,
      email: user?.email?.trim() || "",
      role: user?.role || "",
      refreshUser: () => setUser(readStoredUser()),
      /** Content providers from registered users in localStorage; `{ name, email, role }` each. */
      getProviders: getProvidersFresh,
    }),
    [user, getProvidersFresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
