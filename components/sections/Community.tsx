"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";

export function Community() {
  const { t } = useLang();
  const c = COPY.community;

  return (
    <Section id="community" theme="forest" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {/* Concentric layers visual */}
        <Reveal>
          <div className="glass flex aspect-square items-center justify-center rounded-2xl p-8">
            <div className="relative flex h-full w-full items-center justify-center">
              {[0, 1, 2, 3].map((ring) => (
                <div
                  key={ring}
                  className="absolute rounded-full border border-gold/25"
                  style={{
                    width: `${100 - ring * 22}%`,
                    height: `${100 - ring * 22}%`,
                    opacity: 0.4 + ring * 0.2,
                  }}
                />
              ))}
              <span className="z-10 max-w-[7rem] text-center font-display text-lg font-light text-gold">
                {t({ en: "Point of view", pt: "Ponto de vista" })}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center gap-3">
          {c.layers.map((l, i) => (
            <Reveal key={i} index={i}>
              <div className="flex items-baseline gap-4 border-b border-gold/12 pb-3">
                <span className="font-display text-sm text-gold/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-light text-sand">{t(l.t)}</h3>
                  <p className="mt-0.5 text-sm text-sand/70">{t(l.d)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Provocation>{t(c.provocation)}</Provocation>
    </Section>
  );
}
