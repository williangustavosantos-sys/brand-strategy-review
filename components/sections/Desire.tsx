"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { Lock, Repeat, BookOpen, Minus } from "lucide-react";

const icons = [Lock, Repeat, BookOpen, Minus];

export function Desire() {
  const { t } = useLang();
  const c = COPY.desire;

  return (
    <Section id="desire" theme="forest" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
        {c.levers.map((l, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={i} index={i}>
              <div className="group flex h-full flex-col bg-forest p-7 transition-colors duration-500 hover:bg-forest-light">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-forest-dark">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-light text-sand">
                  {t(l.t)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/70">
                  {t(l.d)}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Provocation>{t(c.provocation)}</Provocation>
    </Section>
  );
}
