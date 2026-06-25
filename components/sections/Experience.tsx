"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";

export function Experience() {
  const { t } = useLang();
  const c = COPY.experience;

  return (
    <Section id="experience" theme="deep" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      {/* Journey timeline */}
      <div className="mt-16">
        <div className="relative">
          <div className="absolute left-0 top-5 hidden h-px w-full bg-gold/20 md:block" />
          <ol className="grid gap-8 md:grid-cols-5 md:gap-4">
            {c.moments.map((m, i) => (
              <Reveal key={i} index={i} as="li">
                <div className="flex flex-col">
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-forest-dark font-display text-sm text-gold">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-light text-sand">
                    {t(m.t)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-sand/70">
                    {t(m.d)}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>

      <Provocation>{t(c.provocation)}</Provocation>
    </Section>
  );
}
