import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
export default function HelpAssistant({ find }) {
  const [open, setOpen] = useState(false);
  const { t, w } = useLanguage();
  return (
    <aside className="help">
      {open && (
        <section className="panel">
          <h3>{t("Help assistant")}</h3>
          <p>{w[20]}</p>
          <div className="chips">
            <button
              onClick={() => {
                find();
                setOpen(false);
              }}
            >
              {w[1]}
            </button>
            <button
              onClick={() => {
                location.hash = "/doctor";
                setOpen(false);
              }}
            >
              {w[2]}
            </button>
            <button
              onClick={() => {
                location.hash = "/bookings";
                setOpen(false);
              }}
            >
              {w[3]}
            </button>
            <button
              onClick={() => {
                find("all", true);
                setOpen(false);
              }}
            >
              {w[9]}
            </button>
          </div>
        </section>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        {" "}
        {open ? "×" : "✦"} {t("Help assistant")}
      </button>
    </aside>
  );
}
