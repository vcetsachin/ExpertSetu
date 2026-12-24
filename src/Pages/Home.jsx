import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const go = (p) => (location.hash = "/" + p);
export default function Home({ approved, find, card }) {
  const { services } = useStore();
  const keys = services.filter((s) => s.active).map((s) => s.id);
  const { t, w, label } = useLanguage();
  return (
    <>
      <header className="hero">
        <div>
          <span className="eyebrow">
            ✳ {t("LOCAL REPAIR MARKETPLACE \u00b7 NAGPUR DEMO")}
          </span>
          <h1>{w[6]}</h1>
          <p>{w[7]}</p>
          <div className="actions">
            <button onClick={() => find()}>{w[8]} →</button>
            <button className="secondary" onClick={() => find("all", true)}>
              ⚡ {w[9]}
            </button>
          </div>
        </div>
        <div className="heroart">
          <div className="orbit">🛠️</div>
          <div className="float one">
            ✓ {approved.length} {t("demo experts")}
          </div>
          <div className="float two">₹ {t("Transparent estimates")}</div>
          <div className="float three">✦ {w[2]}</div>
        </div>
      </header>
      <div className="stats">
        <div>
          <b>{keys.length}</b> {t("Services")}
        </div>
        <div>
          <b>{approved.length}</b> {t("Experts")}
        </div>
        <div>
          <b>4</b> {t("Languages")}
        </div>
        <div>
          <b>24/7</b> {t("Browse")}
        </div>
      </div>
      <h2>{w[20]}</h2>
      <div className="services">
        {keys.map((k) => (
          <button className="tile" key={k} onClick={() => find(k)}>
            <span>{services.find((s) => s.id === k)?.icon}</span>
            {label(k)} <small>→</small>
          </button>
        ))}
      </div>
      <div className="banner">
        <div>
          <h2>{w[2]}</h2>
          <p>
            {t(
              "Identify likely faults and check a repair quote before booking.",
            )}
          </p>
        </div>
        <button onClick={() => go("doctor")}>{t("Start diagnosis")} →</button>
      </div>
      <h2>{t("Featured experts")}</h2>
      <div className="grid">
        {[...approved]
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 3)
          .map(card)}
      </div>
    </>
  );
}
