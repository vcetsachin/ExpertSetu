import { useStore } from "./Store";
import React, { createContext, useContext } from "react";
import { dictionary } from "../Translations/dictionary";
import { words, labels } from "../Translations/words";
import { SERVICES } from "../data";
export const LanguageContext = createContext();
export const useLanguage = () => useContext(LanguageContext);
export function LanguageProvider({ lang, children }) {
  const { services } = useStore();
  const t = (k) => dictionary[k]?.[["hi", "mr", "gu", "en"].indexOf(lang)] || k;
  const label = (k) => {
    const service = services.find((s) => s.id === k);
    if (service && service.name !== k) return service.name;
    return (labels[lang] || labels.en)[Object.keys(SERVICES).indexOf(k)] || k;
  };
  return (
    <LanguageContext.Provider
      value={{ t, label, w: words[lang] || words.en, lang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
