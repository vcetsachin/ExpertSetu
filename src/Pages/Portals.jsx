import React from "react";
import { useLanguage } from "../Context/LanguageContext";
export default function Portals() {
  const { t } = useLanguage();
  return (
    <>
      <div className="portal-hero">
        <small>FIXMITRA • 4.0</small>
        <h1>{t("Choose your portal")}</h1>
        <p>{t("One platform. Three connected experiences.")}</p>
      </div>
      <div className="grid">
        {[
          ["user", "👤", "Book and track repairs"],
          ["expert", "🛠️", "Manage service requests"],
          ["admin", "🛡️", "Manage the marketplace"],
        ].map(([r, i, d]) => (
          <article className="panel portal-card" key={r}>
            <span>{i}</span>
            <h2>{t(r)}</h2>
            <p>{t(d)}</p>
            <a className="btn" href={"#/" + r + "-login"}>
              {t("Login")} →
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
