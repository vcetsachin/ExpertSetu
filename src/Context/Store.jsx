import React, { createContext, useContext, useEffect, useState } from "react";
import { useShared } from "./Portal";
import { SEED, SERVICES } from "../data";
const Ctx = createContext();
export const useStore = () => useContext(Ctx);
function load() {
  try {
    return JSON.parse(localStorage.getItem("fixmitra")) || SEED;
  } catch {
    return SEED;
  }
}
export function Store({ children }) {
  const [services, setServices] = useShared(
    "fm4-services",
    Object.entries(SERVICES).map(([id, icon]) => ({
      id,
      name: id,
      icon,
      active: true,
    })),
  );
  const [techs, setTechs] = useShared("fixmitra", SEED);
  const add = (t) => {
    const id = Date.now();
    setTechs((l) => [
      ...l,
      { ...t, id, rating: 0, available: true, status: "pending" },
    ]);
    return id;
  };
  const update = (id, change) =>
    setTechs((l) => l.map((t) => (t.id === id ? { ...t, ...change } : t)));
  const remove = (id) => setTechs((l) => l.filter((t) => t.id !== id));
  return (
    <Ctx.Provider value={{ techs, add, update, remove, services, setServices }}>
      {children}
    </Ctx.Provider>
  );
}
