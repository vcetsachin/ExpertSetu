import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const keys = Object.keys(SERVICES);
const go = (p) => (location.hash = "/" + p);
export default function Bookings({ bookings, B, find }) {
  const { t, w, label } = useLanguage();
  return (
    <>
      <h1>{w[3]}</h1>
      {!bookings.length && (
        <div className="panel">
          {t("No bookings yet.")} <button onClick={() => find()}>{w[1]}</button>
        </div>
      )}
      {bookings.map((b) => (
        <article className="panel" key={b.id}>
          <small className="tag">{t(b.status)}</small>
          <h3>
            {b.name} · {label(b.service)}
          </h3>
          <p>
            {b.date} · {b.time} · ₹{b.price} {t("visit fee")}
          </p>
          <p>
            {t("Ticket")} #{b.id}
          </p>
          <h4>{t("Service tracking")}</h4>
          <div className="timeline">
            {["Demo requested", "Confirmed", "In progress", "Completed"].map(
              (status, i) => (
                <span
                  key={status}
                  className={
                    i <=
                    [
                      "Demo requested",
                      "Confirmed",
                      "In progress",
                      "Completed",
                    ].indexOf(b.status)
                      ? "reached"
                      : ""
                  }
                >
                  {t(status)}
                </span>
              ),
            )}
          </div>
          <button className="secondary" onClick={() => window.print()}>
            {t("Print booking")}
          </button>
          {!["Cancelled", "Completed"].includes(b.status) && (
            <label>
              {t("Demo status update")}
              <select
                value={b.status}
                onChange={(e) =>
                  B((s) =>
                    s.map((x) =>
                      x.id === b.id ? { ...x, status: e.target.value } : x,
                    ),
                  )
                }
              >
                {[
                  "Demo requested",
                  "Confirmed",
                  "In progress",
                  "Completed",
                ].map((status) => (
                  <option key={status} value={status}>
                    {t(status)}
                  </option>
                ))}
              </select>
            </label>
          )}
          {b.status !== "Cancelled" && (
            <button
              className="secondary"
              onClick={() =>
                B((s) =>
                  s.map((x) =>
                    x.id === b.id ? { ...x, status: "Cancelled" } : x,
                  ),
                )
              }
            >
              {w[18]}
            </button>
          )}
        </article>
      ))}
    </>
  );
}
