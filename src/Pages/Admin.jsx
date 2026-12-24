import ServiceManagement from "../Components/ServiceManagement";
import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const go = (p) => (location.hash = "/" + p);
export default function Admin() {
  const { services } = useStore();
  const keys = services.filter((s) => s.active).map((s) => s.id);
  const { t: tr, label } = useLanguage();
  const { techs, update, remove } = useStore();
  const pending = techs.filter((t) => t.status === "pending");
  return (
    <>
      <h2>{tr("Admin panel")}</h2>
      <ServiceManagement />
      <div className="grid wide">
        {[
          [tr("Total"), techs.length],
          [tr("Pending"), pending.length],
          [tr("Available"), techs.filter((t) => t.available).length],
        ].map(([k, v]) => (
          <div key={k} className="card">
            <b className="big">{v}</b>
            {k}
          </div>
        ))}
      </div>
      <div className="panel full">
        {keys.map((s) => {
          const n = techs.filter((t) => t.service === s).length;
          return (
            <div key={s} className="meter">
              <span>{label(s)}</span>
              <div
                style={{ width: `${(n / Math.max(techs.length, 1)) * 100}%` }}
              />
              {n}
            </div>
          );
        })}
      </div>
      <div className="panel full">
        {techs.map((t) => (
          <div key={t.id} className="row">
            <span>
              <b>{t.name}</b> · {label(t.service)} · {t.area} · {tr(t.status)}
            </span>
            <span>
              {t.status === "pending" && (
                <button onClick={() => update(t.id, { status: "approved" })}>
                  {tr("Approve")}
                </button>
              )}
              <button
                className="ghost"
                onClick={() => update(t.id, { available: !t.available })}
              >
                {t.available ? tr("Set busy") : tr("Set available")}
              </button>
              <button className="ghost" onClick={() => remove(t.id)}>
                {tr("Remove")}
              </button>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
