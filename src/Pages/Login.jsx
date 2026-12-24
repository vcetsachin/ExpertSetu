import React, { useState } from "react";
import { usePortal } from "../Context/Portal";
import { useStore } from "../Context/Store";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES } from "../data";
export default function Login({ role }) {
  const { t, label } = useLanguage();
  const { accounts, save, login } = usePortal();
  const { add, services } = useStore();
  const [register, R] = useState(false),
    [error, E] = useState("");
  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const email = f.email.trim().toLowerCase();
    const hash = Array.from(
      new Uint8Array(
        await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(f.password),
        ),
      ),
    )
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("");
    let a;
    if (role === "admin") {
      if (email !== "admin@fixmitra.demo" || f.password !== "Admin123!")
        return E("Invalid credentials");
      a = { id: "admin", role, name: "Admin" };
    } else if (register) {
      if (accounts.some((x) => x.email === email && x.role === role))
        return E("Account already exists");
      const id = crypto.randomUUID();
      a = { id, email, role, name: f.name, hash };
      if (
        role === "expert" &&
        !services.some((s) => s.active && s.id === f.service)
      )
        return E("Select an active service");
      if (role === "expert")
        a.techId = add({
          name: f.name,
          service: f.service,
          area: f.area,
          phone: f.phone,
          years: +f.years,
          price: +f.price,
        });
      save((s) => [...s, a]);
    } else {
      a = accounts.find(
        (x) => x.email === email && x.role === role && x.hash === hash,
      );
      if (!a) return E("Invalid credentials");
    }
    const { hash: _, ...safe } = a;
    login(safe);
    location.hash = "/" + role + "-dashboard";
  }
  return (
    <section className="portal-login">
      <form className="panel" onSubmit={submit}>
        <span className="eyebrow">FIXMITRA / {t(role)}</span>
        <h1>
          {t(role)} · {t(register ? "Register" : "Login")}
        </h1>
        {register && (
          <label>
            {t("Naam")}
            <input name="name" required />
          </label>
        )}
        <label>
          {t("Email")}
          <input type="email" name="email" required />
        </label>
        <label>
          {t("Password")}
          <input type="password" name="password" minLength="6" required />
        </label>
        {register && role === "expert" && (
          <>
            <label>
              {t("Kaam")}
              <select name="service">
                {services
                  .filter((s) => s.active)
                  .map((s) => s.id)
                  .map((k) => (
                    <option key={k} value={k}>
                      {label(k)}
                    </option>
                  ))}
              </select>
            </label>
            {[
              ["area", "Area", "text"],
              ["phone", "Phone (10 digit)", "tel"],
              ["years", "Experience (saal)", "number"],
              ["price", "Visit charge (₹)", "number"],
            ].map(([n, k, type]) => (
              <label key={n}>
                {t(k)}
                <input
                  name={n}
                  type={type}
                  min={type === "number" ? 0 : undefined}
                  pattern={n === "phone" ? "[0-9]{10}" : undefined}
                  required
                />
              </label>
            ))}
          </>
        )}
        {error && <p role="alert">{t(error)}</p>}
        <button>{t(register ? "Register" : "Login")}</button>
        {role !== "admin" && (
          <button
            type="button"
            className="secondary"
            onClick={() => {
              R(!register);
              E("");
            }}
          >
            {t(register ? "Login" : "Register")}
          </button>
        )}
        {role === "admin" && <p>Demo: admin@fixmitra.demo / Admin123!</p>}
      </form>
    </section>
  );
}
