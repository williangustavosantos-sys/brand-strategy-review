"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { ArrowRight } from "lucide-react";

export function LuxuryMarketing() {
  const { t } = useLang();
  const c = COPY.marketing;

  return (
    <Section id="marketing" theme="sand" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 overflow-hidden rounded-2xl border border-forest/10">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center bg-forest/5 px-6 py-4 text-xs font-medium uppercase tracking-wider text-forest/60 sm:px-10">
          <span>{t({ en: "Mass marketing", pt: "Marketing de massa" })}</span>
          <span />
          <span className="text-right text-gold-deep">
            {t({ en: "Luxury marketing", pt: "Marketing de luxo" })}
          </span>
        </div>
        {c.contrasts.map((row, i) => (
          <Reveal key={i} index={i}>
            <div
              className={`grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-5 sm:px-10 ${
                i % 2 ? "bg-white/30" : "bg-transparent"
              }`}
            >
              <span className="text-sm text-forest/55 line-through decoration-forest/20 sm:text-base">
                {t(row.mass)}
              </span>
              <ArrowRight className="h-4 w-4 text-gold" />
              <span className="text-right font-display text-lg font-light text-forest sm:text-xl">
                {t(row.luxe)}
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      <Provocation theme="sand">{t(c.provocation)}</Provocation>
    </Section>
  );
}
