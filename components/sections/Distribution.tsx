"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { Check, X } from "lucide-react";

export function Distribution() {
  const { t } = useLang();
  const c = COPY.distribution;

  return (
    <Section id="distribution" theme="sand" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {c.channels.map((ch, i) => (
          <Reveal key={i} index={i}>
            <div
              className={`flex h-full flex-col rounded-2xl border p-7 transition-all duration-500 ${
                i === 0
                  ? "border-gold/50 bg-forest text-sand shadow-[0_24px_60px_-30px_rgba(11,43,34,0.6)]"
                  : "border-forest/10 bg-white/40 text-forest hover:bg-white/70"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm opacity-50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i === 0 && (
                  <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-forest-dark">
                    {t({ en: "Recommended", pt: "Recomendado" })}
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-2xl font-light">{t(ch.t)}</h3>

              <div className="mt-5 space-y-2.5">
                <p className="flex items-start gap-2 text-sm">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-gold" : "text-forest/60"}`} />
                  <span className={i === 0 ? "text-sand/85" : "text-forest/75"}>{t(ch.pros)}</span>
                </p>
                <p className="flex items-start gap-2 text-sm">
                  <X className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-sand/40" : "text-forest/40"}`} />
                  <span className={i === 0 ? "text-sand/65" : "text-forest/55"}>{t(ch.cons)}</span>
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Provocation theme="sand">{t(c.provocation)}</Provocation>
    </Section>
  );
}
