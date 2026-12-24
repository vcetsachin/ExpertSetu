import { usePortal } from "./Context/Portal";
import Login from "./Pages/Login";
import Portals from "./Pages/Portals";
import Dashboard from "./Pages/Dashboard";
import React, { useState, useEffect } from "react";
import { useStore } from "./Context/Store";
import { LanguageProvider, useLanguage } from "./Context/LanguageContext";
import { SERVICES } from "./data";
import HelpAssistant from "./Components/HelpAssistant";
import Home from "./Pages/Home";
import Find from "./Pages/Find";
import Doctor from "./Pages/Doctor";
import Bookings from "./Pages/Bookings";
import Join from "./Pages/Join";
import Admin from "./Pages/Admin";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import BookingModal from "./Components/BookingModal";
import TechnicianCard from "./Components/TechnicianCard";
const keys = Object.keys(SERVICES);
const go = (p) => (location.hash = "/" + p);
function persist(k, d) {
  const [v, s] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  });
  useEffect(() => {
    localStorage.setItem(k, JSON.stringify(v));
  }, [k, v]);
  return [v, s];
}
function App({ lang, L }) {
  const { techs, services } = useStore();
  const { session, bookings, B } = usePortal();
  const [dark, D] = persist("fm-dark", false),
    [saved, S] = persist("fm-saved", []);
  const [route, R] = useState(location.hash.slice(2)),
    [q, Q] = useState(""),
    [cat, C] = useState("all"),
    [avail, A] = useState(false),
    [sort, T] = useState("rating"),
    [only, O] = useState(false),
    [compare, X] = useState([]),
    [modal, M] = useState(null),
    [toast, U] = useState(""),
    [issue, I] = useState(null),
    [dc, DC] = useState("TV"),
    [quote, V] = useState("");
  const { label } = useLanguage();
  useEffect(() => {
    const f = () => {
      R(location.hash.slice(2));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.lang = lang;
  }, [dark, lang]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => U(""), 3500);
      return () => clearTimeout(t);
    }
  }, [toast]);
  useEffect(() => {
    if (cat !== "all" && !services.some((s) => s.id === cat && s.active))
      C("all");
    if (!services.some((s) => s.id === dc && s.active)) {
      DC(services.find((s) => s.active)?.id || "");
      I(null);
      V("");
    }
  }, [services, cat, dc]);
  const find = (k = "all", a = false) => {
    C(k);
    A(a);
    O(false);
    Q("");
    go("find");
  };
  const approved = techs.filter(
    (t) =>
      t.status === "approved" &&
      services.some((s) => s.id === t.service && s.active),
  );
  const list = approved
    .filter(
      (t) =>
        (cat === "all" || t.service === cat) &&
        (!avail || t.available) &&
        (!only || saved.includes(t.id)) &&
        `${t.name} ${t.area} ${t.service} ${label(t.service)}`
          .toLowerCase()
          .includes(q.toLowerCase()),
    )
    .sort((a, b) =>
      sort === "price"
        ? a.price - b.price
        : sort === "experience"
          ? b.years - a.years
          : b.rating - a.rating,
    );
  const toggle = (id) =>
    S((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const card = (tech) => (
    <TechnicianCard key={tech.id} {...{ tech, saved, toggle, M, X, compare }} />
  );
  return (
    <>
      <Navbar {...{ route, lang, L, dark, D }} />
      <main>
        {!route && <Home {...{ approved, find, card }} />}
        {route === "find" && (
          <Find {...{ q, Q, cat, C, sort, T, avail, A, only, O, list, card }} />
        )}
        {route === "doctor" && (
          <Doctor {...{ dc, DC, issue, I, quote, V, find }} />
        )}
        {["portals", "join", "admin", "bookings"].includes(route) && (
          <Portals />
        )}
        {["user", "expert", "admin"].map((role) => (
          <React.Fragment key={role}>
            {route === role + "-login" && <Login key={role} role={role} />}
            {route === role + "-dashboard" &&
              (session?.role === role ? <Dashboard /> : <Login role={role} />)}
          </React.Fragment>
        ))}
      </main>
      <Footer />
      <HelpAssistant find={find} />
      <BookingModal {...{ compare, M, X, modal, approved, B, U, toast }} />
    </>
  );
}
export default function Root() {
  const [lang, L] = persist("fm-lang", "en");
  return (
    <LanguageProvider lang={lang}>
      <App {...{ lang, L }} />
    </LanguageProvider>
  );
}
