import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const go = (p) => (location.hash = "/" + p);
export default function Join() {
  const { services } = useStore();
  const keys = services.filter((s) => s.active).map((s) => s.id);
  const { t, label } = useLanguage();
  const { add } = useStore();
  const [done, setDone] = useState(false);
  function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    add({ ...f, years: +f.years, price: +f.price });
    e.target.reset();
    setDone(true);
  }
  return (
    <form className="panel" onSubmit={submit}>
      <h2>{t("Mistri ke roop mein judiye")}</h2>
      <label>
        {t("Naam")}
        <input name="name" required />
      </label>
      <label>
        {t("Kaam")}
        <select name="service">
          {keys.map((k) => (
            <option key={k} value={k}>
              {label(k)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t("Area")}
        <input name="area" required />
      </label>
      <label>
        {t("Phone (10 digit)")}
        <input name="phone" required pattern="[0-9]{10}" />
      </label>
      <label>
        {t("Experience (saal)")}
        <input name="years" type="number" min="0" required />
      </label>
      <label>
        {t("Visit charge (\u20b9)")}
        <input name="price" type="number" min="0" required />
      </label>
      <button>{t("Profile bhejo")}</button>
      {done && (
        <p className="on" role="status">
          {t("Profile bhej di. Admin approve karega tab list mein dikhegi.")}
        </p>
      )}
    </form>
  );
}
