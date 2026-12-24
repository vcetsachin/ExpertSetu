import { usePortal } from "../Context/Portal";
import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const keys = Object.keys(SERVICES);
const go = (p) => (location.hash = "/" + p);
export default function BookingModal({
  compare,
  M,
  X,
  modal,
  approved,
  B,
  U,
  toast,
}) {
  const { t, w, label } = useLanguage();
  const { session } = usePortal();
  const tr = t;
  return (
    <>
      {compare.length > 0 && (
        <div className="comparebar">
          <b>
            {w[15]} ({compare.length}/3)
          </b>
          <button onClick={() => M("compare")}>{w[15]}</button>
          <button className="secondary" onClick={() => X([])}>
            {t("Clear")}
          </button>
        </div>
      )}
      {modal && (
        <div className="overlay" onClick={() => M(null)}>
          <section
            className="dialog"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="icon close"
              onClick={() => M(null)}
              aria-label="Close"
            >
              ×
            </button>
            {modal === "compare" ? (
              <>
                <h2>{w[15]}</h2>
                <div className="comparison">
                  {approved
                    .filter((t) => compare.includes(t.id))
                    .map((t) => (
                      <div key={t.id}>
                        <h3>{t.name}</h3>
                        <p>{label(t.service)}</p>
                        <p>★ {t.rating}</p>
                        <p>
                          {t.years} {tr("yrs")}
                        </p>
                        <b>₹{t.price}</b>
                        <p>{t.area}</p>
                      </div>
                    ))}
                </div>
              </>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (session?.role !== "user") {
                    M(null);
                    go("user-login");
                    return;
                  }
                  const f = Object.fromEntries(new FormData(e.target));
                  B((s) => [
                    {
                      id: Date.now(),
                      techId: modal.id,
                      userId: session.id,
                      customer: session.name,
                      name: modal.name,
                      service: modal.service,
                      price: modal.price,
                      ...f,
                      status: "Requested",
                    },
                    ...s,
                  ]);
                  M(null);
                  U("Demo booking saved");
                  go("user-dashboard");
                }}
              >
                <h2>
                  {w[13]} · {modal.name}
                </h2>
                <p>
                  ₹{modal.price} {t("visit fee")} · {t("Demo only")}
                </p>
                <label>
                  {t("Date")}
                  <input
                    required
                    name="date"
                    type="date"
                    min={new Date(
                      Date.now() - new Date().getTimezoneOffset() * 60000,
                    )
                      .toISOString()
                      .slice(0, 10)}
                  />
                </label>
                <label>
                  {t("Time")}
                  <select name="time">
                    <option>09:00–11:00</option>
                    <option>11:00–13:00</option>
                    <option>14:00–16:00</option>
                    <option>16:00–18:00</option>
                  </select>
                </label>
                <label>
                  {t("Problem description")}
                  <textarea name="problem" required maxLength="300" />
                </label>
                <label>
                  {t("Address")}
                  <input name="address" required />
                </label>
                <button>{w[17]}</button>
              </form>
            )}
          </section>
        </div>
      )}
      {toast && (
        <div role="status" className="toast">
          ✓ {t(toast)}
        </div>
      )}
    </>
  );
}
