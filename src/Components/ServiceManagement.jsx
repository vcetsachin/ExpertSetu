import React, { useState } from "react";
import { useStore } from "../Context/Store";
import { usePortal } from "../Context/Portal";
import { useLanguage } from "../Context/LanguageContext";
export default function ServiceManagement() {
  const { services, setServices, techs } = useStore();
  const { session } = usePortal();
  const { label } = useLanguage();
  const [edit, E] = useState(null),
    [name, N] = useState(""),
    [icon, I] = useState("🛠️"),
    [message, M] = useState("");
  if (session?.role !== "admin") return null;
  function reset() {
    E(null);
    N("");
    I("🛠️");
  }
  function submit(e) {
    e.preventDefault();
    const n = name.trim(),
      i = icon.trim();
    if (!n || !i) return M("Enter a service name and icon.");
    if (
      services.some(
        (s) => s.id !== edit && s.name.toLowerCase() === n.toLowerCase(),
      )
    )
      return M("Service name already exists.");
    setServices((old) =>
      edit
        ? old.map((s) => (s.id === edit ? { ...s, name: n, icon: i } : s))
        : [
            ...old,
            {
              id: "service-" + crypto.randomUUID(),
              name: n,
              icon: i,
              active: true,
            },
          ],
    );
    M(edit ? "Service updated." : "Service added.");
    reset();
  }
  return (
    <section className="panel service-manager">
      <h2>🛠️ Service Management</h2>
      <p>Manage the service catalogue shown to customers and experts.</p>
      <form onSubmit={submit} className="service-editor">
        <label>
          Service name
          <input
            required
            maxLength={60}
            value={name}
            onChange={(e) => N(e.target.value)}
            placeholder="e.g. Laptop Repair"
          />
        </label>
        <label>
          Icon
          <input
            required
            maxLength={16}
            value={icon}
            onChange={(e) => I(e.target.value)}
          />
        </label>
        <div className="actions">
          <button>{edit ? "Save changes" : "Add service"}</button>
          {edit && (
            <button type="button" className="secondary" onClick={reset}>
              Cancel
            </button>
          )}
        </div>
      </form>
      {message && <p role="status">{message}</p>}
      <div className="service-list">
        {services.map((s) => (
          <div className="service-entry" key={s.id}>
            <span className="service-symbol">{s.icon}</span>
            <div>
              <b>{label(s.id)}</b>
              <small>
                {techs.filter((t) => t.service === s.id).length} experts ·{" "}
                {s.active ? "Active" : "Disabled"}
              </small>
            </div>
            <div className="actions">
              <button
                className="secondary"
                onClick={() => {
                  E(s.id);
                  N(s.name);
                  I(s.icon);
                  M("");
                }}
              >
                Edit
              </button>
              <button
                className="secondary"
                onClick={() => {
                  setServices((old) =>
                    old.map((x) =>
                      x.id === s.id ? { ...x, active: !x.active } : x,
                    ),
                  );
                  M(
                    s.active
                      ? "Service disabled. Existing bookings are retained."
                      : "Service enabled.",
                  );
                }}
              >
                {s.active ? "Disable" : "Enable"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
