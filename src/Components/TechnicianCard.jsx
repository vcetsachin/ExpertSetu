import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const keys = Object.keys(SERVICES);
const go = (p) => (location.hash = "/" + p);
export default function TechnicianCard({
  tech: t,
  saved,
  toggle,
  M,
  X,
  compare,
}) {
  const { services } = useStore();
  const { t: tr, w, label } = useLanguage();
  return (
    <article className="expert" key={t.id}>
      <div className="expert-top">
        <span className="avatar">
          {services.find((s) => s.id === t.service)?.icon || "🛠️"}
        </span>
        <button
          className="icon"
          aria-label="Favourite"
          onClick={() => toggle(t.id)}
        >
          {saved.includes(t.id) ? "♥" : "♡"}
        </button>
      </div>
      <small className="tag">{t.available ? w[12] : tr("Busy")}</small>
      <h3>{t.name}</h3>
      <p>
        {label(t.service)} · {t.area}
      </p>
      <p>
        ★ {t.rating || tr("New")} · {t.years} {tr("yrs")}
      </p>
      <div className="price">
        ₹{t.price} <small>{tr("/ visit")}</small>
      </div>
      <div className="actions">
        <button onClick={() => M(t)}>{w[13]}</button>
        <button
          className="secondary"
          onClick={() =>
            X((s) =>
              s.includes(t.id)
                ? s.filter((x) => x !== t.id)
                : s.length < 3
                  ? [...s, t.id]
                  : s,
            )
          }
        >
          {compare.includes(t.id) ? "✓ " : ""}
          {w[15]}
        </button>
      </div>
      {t.phone.startsWith("00000") ? (
        <small>{tr("Demo contact \u2022 calling disabled")}</small>
      ) : (
        <a href={"tel:" + t.phone}>{tr("\u260e Call")}</a>
      )}
    </article>
  );
}
