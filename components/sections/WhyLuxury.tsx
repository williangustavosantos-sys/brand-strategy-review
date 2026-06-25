"use client";

import { Section, Lead } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SourceList } from "@/components/ui/SourceTag";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { Gem, Crown, Users, ShieldCheck, Sparkles } from "lucide-react";

const icons = [Gem, Crown, Users, ShieldCheck, Sparkles];

export function WhyLuxury() {
  const { t } = useLang();
  const c = COPY.whyLuxury;

  return (
    <Section id="why-luxury" theme="sand" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {c.pillars.map((p, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={i} index={i}>
              <div className="group flex h-full flex-col rounded-2xl border border-forest/10 bg-white/40 p-6 transition-all duration-500 hover:border-gold/50 hover:bg-white/70 hover:shadow-[0_18px_40px_-24px_rgba(11,43,34,0.4)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-sand transition-colors group-hover:bg-gold group-hover:text-forest-dark">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-light text-forest">
                  {t(p.k)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest/70">
                  {t(p.v)}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <div className="mt-12 rounded-2xl border border-forest/10 bg-forest p-8 text-sand sm:p-10">
          <p className="eyebrow mb-4">
            {t({ en: "In practice", pt: "Na prática" })}
          </p>
          <p className="max-w-3xl font-display text-xl font-light leading-snug sm:text-2xl">
            {t(c.example)}
          </p>
        </div>
      </Reveal>

      <SourceList ids={["wileyLuxury", "hbrLuxury", "bainLuxury2025"]} />
    </Section>
  );
}
