"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "pt";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  t: <T>(pair: { en: T; pt: T }) => T;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  // Restore preference on mount.
  useEffect(() => {
    const stored = window.localStorage.getItem("bsr-lang");
    if (stored === "en" || stored === "pt") setLang(stored);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("bsr-lang", lang);
    document.documentElement.lang = lang === "en" ? "en-GB" : "pt-BR";
  }, [lang]);

  const value: LanguageContextValue = {
    lang,
    setLang,
    toggle: () => setLang((p) => (p === "en" ? "pt" : "en")),
    t: (pair) => pair[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
