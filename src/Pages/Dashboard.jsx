import React from "react";
import { usePortal } from "../Context/Portal";
import { useStore } from "../Context/Store";
import { useLanguage } from "../Context/LanguageContext";
import Admin from "./Admin";
export default function Dashboard() {
  const { session, bookings, B, accounts } = usePortal();
  const { techs, update } = useStore();
  const { t, label } = useLanguage();
  const role = session.role;
  const tech = techs.find((x) => x.id === session.techId);
  const list = bookings.filter(
    (b) =>
      role === "admin" ||
      (role === "expert"
        ? b.techId === session.techId
        : b.userId === session.id),
  );
  const change = (id, status) =>
    B((s) => s.map((b) => (b.id === id ? { ...b, status } : b)));
  const pending = list.filter((b) => b.status === "Requested").length;
  return (
    <>
      <div className="portal-hero">
        <small>{t(role)} / FIXMITRA</small>
        <h1>{session.name}</h1>
        <p>{t("Dashboard")}</p>
      </div>
      <div className="grid">
        {[
          [t("Total bookings"), list.length],
          [t("Pending"), pending],
          [t("Completed"), list.filter((b) => b.status === "Completed").length],
          [
            t(role === "admin" ? "Total users" : "Earnings"),
            role === "admin"
              ? accounts.filter((a) => a.role === "user").length
              : "₹" +
                list
                  .filter((b) => b.status === "Completed")
                  .reduce((s, b) => s + Number(b.price), 0),
          ],
        ].map(([k, v]) => (
          <div className="panel" key={k}>
            <small>{k}</small>
            <h2>{v}</h2>
          </div>
        ))}
      </div>
      {role === "admin" && <Admin />}
      {role === "expert" && (
        <div className="panel">
          <h3>
            {t("Profile status")}: {t(tech?.status || "Removed")}
          </h3>
          {tech?.status === "approved" && (
            <button
              onClick={() => update(tech.id, { available: !tech.available })}
            >
              {t(tech.available ? "Set busy" : "Set available")}
            </button>
          )}
        </div>
      )}
      {role === "user" && (
        <a className="btn" href="#/find">
          {t("Find experts")}
        </a>
      )}
      <h2>
        🔔 {t("Service requests")} ({pending})
      </h2>
      {!list.length && <p>{t("No bookings yet.")}</p>}
      {list.map((b) => (
        <article className="panel" key={b.id}>
          <small className="tag">{t(b.status)}</small>
          <h3>
            {label(b.service)} · {role === "expert" ? b.customer : b.name}
          </h3>
          <p>
            {b.date} · {b.time} · ₹{b.price}
          </p>
          <p>{b.problem}</p>
          <p>{b.address}</p>
          <div className="actions">
            {role === "expert" && b.status === "Requested" && (
              <>
                <button onClick={() => change(b.id, "Accepted")}>
                  {t("Accept")}
                </button>
                <button
                  className="secondary"
                  onClick={() => change(b.id, "Rejected")}
                >
                  {t("Reject")}
                </button>
              </>
            )}
            {role === "expert" &&
              ["Accepted", "On the way", "In progress"].includes(b.status) && (
                <button
                  onClick={() =>
                    change(
                      b.id,
                      {
                        Accepted: "On the way",
                        "On the way": "In progress",
                        "In progress": "Completed",
                      }[b.status],
                    )
                  }
                >
                  {t(
                    {
                      Accepted: "On the way",
                      "On the way": "In progress",
                      "In progress": "Completed",
                    }[b.status],
                  )}
                </button>
              )}
            {role === "user" &&
              ["Requested", "Accepted"].includes(b.status) && (
                <button
                  className="secondary"
                  onClick={() => change(b.id, "Cancelled")}
                >
                  {t("Cancelled")}
                </button>
              )}
            {b.status === "Completed" && (
              <button onClick={() => window.print()}>
                {t("Print booking")}
              </button>
            )}
          </div>
        </article>
      ))}
    </>
  );
}
