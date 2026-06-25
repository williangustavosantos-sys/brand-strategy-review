"use client";

import { ArrowUpRight } from "lucide-react";
import { SOURCES, type Source } from "@/content/data";
import { useLang } from "@/components/LanguageProvider";

/**
 * Renders an inline, clickable citation. Every statistic in the deck
 * is paired with one of these. Pass either a source id or a Source object.
 */
export function SourceTag({
  id,
  source,
  className = "",
}: {
  id?: keyof typeof SOURCES;
  source?: Source;
  className?: string;
}) {
  const { t } = useLang();
  const s = source ?? (id ? SOURCES[id] : undefined);
  if (!s) return null;

  return (
    <a
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 text-[11px] leading-tight text-gold/70 transition-colors hover:text-gold ${className}`}
    >
      <span className="uppercase tracking-wider">{t({ en: "Source", pt: "Fonte" })}:</span>
      <span className="border-b border-gold/20 group-hover:border-gold/60">
        {s.publisher} · {s.year}
      </span>
      <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export function SourceList({ ids }: { ids: (keyof typeof SOURCES)[] }) {
  const { t } = useLang();
  return (
    <div className="mt-8 border-t border-gold/15 pt-5">
      <p className="eyebrow mb-3">{t({ en: "Sources", pt: "Fontes" })}</p>
      <ul className="space-y-1.5">
        {ids.map((i) => {
          const s = SOURCES[i];
          return (
            <li key={i}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-start gap-1.5 text-xs text-current/70 transition-colors hover:text-gold"
              >
                <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 opacity-60" />
                <span>
                  <span className="font-medium">{s.publisher}</span>
                  <span className="opacity-70"> — {s.title} ({s.year})</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
