"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SourceTag } from "@/components/ui/SourceTag";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";

export function MarketContext() {
  const { t } = useLang();
  const c = COPY.context;

  return (
    <Section id="context" theme="forest" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {c.cards.map((card, i) => (
          <Reveal key={i} index={i}>
            <div className="glass flex h-full flex-col rounded-2xl p-7">
              <span className="font-display text-sm text-gold/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-2xl font-light text-sand">
                {t(card.title)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sand/75">
                {t(card.text)}
              </p>
              {i === 0 && <SourceTag id="mckinseyStateOfBeauty" className="mt-4" />}
              {i === 1 && <SourceTag id="cosmeticsDesign" className="mt-4" />}
              {i === 2 && <SourceTag id="bainLuxury2025" className="mt-4" />}
            </div>
          </Reveal>
        ))}
      </div>

      <Provocation>{t(c.provocation)}</Provocation>
    </Section>
  );
}
