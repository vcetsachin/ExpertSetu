import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const go = (p) => (location.hash = "/" + p);
export default function Doctor({ dc, DC, issue, I, quote, V, find }) {
  const { services } = useStore();
  const keys = services.filter((s) => s.active).map((s) => s.id);
  const { t, w, label } = useLanguage();
  return (
    <section className="panel">
      <h1>🩺 {w[2]}</h1>
      <p>
        {t(
          "Rule-based guidance \u00b7 illustrative estimates, not a confirmed diagnosis.",
        )}
      </p>
      <h3>01 / {w[11]}</h3>
      <div className="chips">
        {keys.map((k) => (
          <button
            className={dc === k ? "" : "secondary"}
            key={k}
            onClick={() => {
              DC(k);
              I(null);
              V("");
            }}
          >
            {services.find((s) => s.id === k)?.icon} {label(k)}
          </button>
        ))}
      </div>
      <h3>02 / {t("Symptoms")}</h3>
      <div className="chips">
        {(keys.includes(dc) ? DOCTOR[dc] || [] : []).map((d) => (
          <button
            key={d[0]}
            className={issue === d ? "" : "secondary"}
            onClick={() => {
              I(d);
              V("");
            }}
          >
            {t(d[0])}
          </button>
        ))}
      </div>
      {(!keys.includes(dc) || !DOCTOR[dc]) && (
        <p>
          {t("No diagnosis available for this service.")}{" "}
          <button onClick={() => find(keys.includes(dc) ? dc : "all")}>
            {w[1]}
          </button>
        </p>
      )}
      {issue && keys.includes(dc) && (
        <div className="result">
          <h3>{t(issue[1])}</h3>
          <div className="price">
            ₹{issue[2]} – ₹{issue[3]}
          </div>
          <p>
            {t(
              "Do not attempt hazardous electrical or mechanical repairs. Contact a qualified technician.",
            )}
          </p>
          <label>
            {t("Quoted amount (\u20b9)")}
            <input
              type="number"
              min="0"
              value={quote}
              onChange={(e) => V(e.target.value)}
            />
          </label>
          {quote !== "" && Number(quote) >= 0 && (
            <p>
              {Number(quote) > issue[3]
                ? t("Above demo range \u2014 ask for an itemised quote.")
                : Number(quote) < issue[2]
                  ? t("Below demo range \u2014 confirm parts and labour.")
                  : t("Within illustrative range.")}
            </p>
          )}
          <button onClick={() => find(dc)}>{w[1]}</button>
        </div>
      )}
    </section>
  );
}
