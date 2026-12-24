import { usePortal } from "../Context/Portal";
import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const keys = Object.keys(SERVICES);
const go = (p) => (location.hash = "/" + p);
export default function Navbar({ route, lang, L, dark, D }) {
  const { t, w, label } = useLanguage();
  const tr = t;
  const { session, logout, bookings } = usePortal();
  const count = bookings.filter(
    (b) =>
      session?.role === "expert" &&
      b.techId === session.techId &&
      b.status === "Requested",
  ).length;
  return (
    <nav>
      <a className="logo" href="#/">
        ✳ Expert<span>Setu</span>
      </a>
      <div className="navlinks">
        {["", "find", "doctor"].map((p, i) => (
          <a className={route === p ? "active" : ""} href={"#/" + p} key={p}>
            {w[i]}
          </a>
        ))}
        <a href="#/portals">{t("Portals")}</a>
        {session && (
          <>
            <a href={"#/" + session.role + "-dashboard"}>
              {t("Dashboard")} {count > 0 && `🔔 ${count}`}
            </a>
            <button className="secondary" onClick={logout}>
              {t("Logout")}
            </button>
          </>
        )}
      </div>
      <div className="tools">
        <select
          aria-label="Language"
          value={lang}
          onChange={(e) => L(e.target.value)}
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="mr">मराठी</option>
          <option value="gu">ગુજરાતી</option>
        </select>
        <button className="icon" aria-label="Theme" onClick={() => D(!dark)}>
          {dark ? "☀" : "☾"}
        </button>
      </div>
    </nav>
  );
}
