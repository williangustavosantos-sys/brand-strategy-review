"use client";

import { Section, Lead } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";

export function Vision() {
  const { t } = useLang();
  const c = COPY.vision;

  return (
    <Section id="vision" theme="forest" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.moves.map((m, i) => (
          <Reveal key={i} index={i % 3}>
            <div className="group flex h-full flex-col rounded-2xl border border-gold/15 bg-forest-light/15 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-forest-light/25">
              <h3 className="font-display text-2xl font-light text-gold">{t(m.t)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-sand/80">{t(m.d)}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Closing statement */}
      <Reveal>
        <div className="mt-16 rounded-3xl border border-gold/25 bg-gradient-to-br from-forest-light/40 to-forest-dark/60 p-10 text-center sm:p-16">
          <p className="mx-auto max-w-3xl font-display text-2xl font-light leading-snug text-sand sm:text-3xl md:text-4xl">
            <span className="shimmer-text">{t(c.closing)}</span>
          </p>
        </div>
      </Reveal>

      {/* Footer */}
      <footer className="mt-20 border-t border-gold/15 pt-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <p className="font-display text-lg text-sand">Brand Strategy Review</p>
            <p className="mt-1 text-xs uppercase tracking-luxe text-gold/60">
              Science · Luxury · Desire · Growth
            </p>
          </div>
          <LanguageToggle />
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-sand/45">
          {t({
            en: "Independent strategic review prepared for discussion. All figures are attributed to their original publishers with links to the source. Market estimates vary between research houses; ranges are noted where relevant. This document is intended to provoke debate, not to constitute investment advice.",
            pt: "Análise estratégica independente preparada para discussão. Todos os números são atribuídos a seus editores originais, com links para a fonte. Estimativas de mercado variam entre as consultorias; faixas são indicadas quando relevante. Este documento busca provocar debate, não constituir recomendação de investimento.",
          })}
        </p>
      </footer>
    </Section>
  );
}
