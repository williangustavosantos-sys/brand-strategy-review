"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { ScrollText, FlaskConical, Package, Mic } from "lucide-react";

const icons = [ScrollText, FlaskConical, Package, Mic];

export function PressKits() {
  const { t } = useLang();
  const c = COPY.press;

  return (
    <Section id="press" theme="forest" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.elements.map((e, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={i} index={i}>
              <div className="group relative flex h-full flex-col rounded-2xl border border-gold/15 bg-forest-light/20 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40">
                <Icon className="h-6 w-6 text-gold" />
                <h3 className="mt-5 font-display text-2xl font-light text-sand">
                  {t(e.t)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/70">
                  {t(e.d)}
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
