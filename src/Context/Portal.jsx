import React, { createContext, useContext, useState, useEffect } from "react";
const C = createContext();
export const usePortal = () => useContext(C);
export function useShared(key, initial) {
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  };
  const [value, set] = useState(read);
  useEffect(() => {
    const f = (e) => {
      if (e.key === key) set(read());
    };
    window.addEventListener("storage", f);
    return () => window.removeEventListener("storage", f);
  }, [key]);
  return [
    value,
    (change) => {
      const next = typeof change === "function" ? change(read()) : change;
      localStorage.setItem(key, JSON.stringify(next));
      set(next);
    },
  ];
}
export function Portal({ children }) {
  const [accounts, save] = useShared("fm4-accounts", []);
  const [bookings, B] = useShared("fm4-bookings", []);
  const [session, S] = useState(() =>
    JSON.parse(sessionStorage.getItem("fm4-session") || "null"),
  );
  const login = (a) => {
    sessionStorage.setItem("fm4-session", JSON.stringify(a));
    S(a);
  };
  const logout = () => {
    sessionStorage.removeItem("fm4-session");
    S(null);
    location.hash = "/";
  };
  return (
    <C.Provider value={{ accounts, save, bookings, B, session, login, logout }}>
      {children}
    </C.Provider>
  );
}
