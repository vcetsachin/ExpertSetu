import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const go = (p) => (location.hash = "/" + p);
export default function Find({
  q,
  Q,
  cat,
  C,
  sort,
  T,
  avail,
  A,
  only,
  O,
  list,
  card,
}) {
  const { services } = useStore();
  const keys = services.filter((s) => s.active).map((s) => s.id);
  const { t, w, label } = useLanguage();
  return (
    <>
      <h1>{w[1]}</h1>
      <div className="filters">
        <input
          placeholder={w[10]}
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <button
          className="secondary"
          onClick={() => {
            const Speech =
              window.SpeechRecognition || window.webkitSpeechRecognition;
            if (!Speech) {
              alert(t("Voice unavailable"));
              return;
            }
            const r = new Speech();
            r.lang =
              { en: "en-IN", hi: "hi-IN", mr: "mr-IN", gu: "gu-IN" }[
                document.documentElement.lang
              ] || "en-IN";
            r.onresult = (e) => Q(e.results[0][0].transcript);
            r.onerror = () => alert(t("Voice unavailable"));
            try {
              r.start();
            } catch {
              alert(t("Voice unavailable"));
            }
          }}
        >
          🎙 {t("Voice search")}
        </button>
        <select value={cat} onChange={(e) => C(e.target.value)}>
          <option value="all">{w[11]}</option>
          {keys.map((k) => (
            <option key={k} value={k}>
              {label(k)}
            </option>
          ))}
        </select>
        <select value={sort} onChange={(e) => T(e.target.value)}>
          <option value="rating">{t("Top rated")}</option>
          <option value="price">{t("Lowest price")}</option>
          <option value="experience">{t("Experience")}</option>
        </select>
        <label>
          <input
            type="checkbox"
            checked={avail}
            onChange={(e) => A(e.target.checked)}
          />
          {w[12]}
        </label>
        <label>
          <input
            type="checkbox"
            checked={only}
            onChange={(e) => O(e.target.checked)}
          />
          ♥ {w[14]}
        </label>
      </div>
      <p>
        {list.length} {t("results")}
      </p>
      <div className="grid">{list.map(card)}</div>
      {!list.length && <p>{w[16]}</p>}
    </>
  );
}
