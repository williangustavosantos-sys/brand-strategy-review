"use client";

import { Section, Lead } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { AlertTriangle } from "lucide-react";

const sevColor: Record<string, string> = {
  High: "bg-red-400/15 text-red-300 border-red-400/30",
  Alto: "bg-red-400/15 text-red-300 border-red-400/30",
  Medium: "bg-gold/15 text-gold border-gold/30",
  "Médio": "bg-gold/15 text-gold border-gold/30",
  Low: "bg-sand/10 text-sand/70 border-sand/20",
  Baixo: "bg-sand/10 text-sand/70 border-sand/20",
};

export function Risks() {
  const { t } = useLang();
  const c = COPY.risks;

  return (
    <Section id="risks" theme="forest" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {c.items.map((item, i) => {
          const sev = t(item.sev);
          return (
            <Reveal key={i} index={i % 2}>
              <div className="group flex h-full gap-4 rounded-2xl border border-gold/15 bg-forest-light/15 p-6 transition-all duration-500 hover:border-gold/40 hover:bg-forest-light/25">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold/70" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-light text-sand">
                      {t(item.t)}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${sevColor[sev] ?? sevColor.Low}`}
                    >
                      {sev}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-sand/75">
                    {t(item.d)}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
