import React, { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";
import { SERVICES, DOCTOR } from "../data";
import { useStore } from "../Context/Store";
const keys = Object.keys(SERVICES);
const go = (p) => (location.hash = "/" + p);
export default function Footer({}) {
  const { t, w, label } = useLanguage();
  const tr = t;
  return (
    <footer>
      <b>✳ ExpertSetu</b>
      <span>
        {w[19]} · {t("Browser-only prototype")}
      </span>
    </footer>
  );
}
