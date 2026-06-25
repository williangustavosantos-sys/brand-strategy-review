"use client";

import { useLang } from "@/components/LanguageProvider";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`inline-flex items-center rounded-full border border-gold/30 bg-forest-dark/40 p-0.5 backdrop-blur ${
        compact ? "scale-90" : ""
      }`}
      role="group"
      aria-label="Language"
    >
      {(["en", "pt"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wider transition-all duration-500 ${
            lang === l
              ? "bg-gold text-forest-dark"
              : "text-sand/60 hover:text-sand"
          }`}
        >
          {l === "en" ? "EN" : "PT"}
        </button>
      ))}
    </div>
  );
}
