"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ChartFrame } from "@/components/charts/ChartFrame";
import { PriceLadder } from "@/components/charts/Charts";
import { SourceList } from "@/components/ui/SourceTag";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { priceLadder } from "@/content/data";

export function ScienceVsBrand() {
  const { t } = useLang();
  const c = COPY.scienceBrand;

  // Quadrant positions: [science(x), desire(y)] 0..1
  const positions = [
    { left: "12%", bottom: "12%" }, // commodity
    { left: "12%", bottom: "70%" }, // lab brand (high science low desire) -> actually science high? keep schematic
    { left: "70%", bottom: "12%" }, // hype
    { left: "70%", bottom: "70%" }, // icon
  ];

  return (
    <Section id="science-brand" theme="deep" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {/* Quadrant map */}
        <Reveal>
          <div className="glass-dark rounded-2xl p-6 sm:p-8">
            <p className="eyebrow mb-6">{t(c.axisTitle)}</p>
            <div className="relative aspect-square w-full rounded-xl border border-gold/15 bg-forest-dark/40">
              {/* axes */}
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gold/15" />
              <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gold/15" />
              <span className="absolute -bottom-6 right-2 text-[10px] uppercase tracking-wider text-sand/50">
                {t({ en: "Science →", pt: "Ciência →" })}
              </span>
              <span className="absolute -left-2 top-1 -rotate-90 origin-top-left text-[10px] uppercase tracking-wider text-sand/50">
                {t({ en: "Desire →", pt: "Desejo →" })}
              </span>

              {c.quadrants.map((q, i) => (
                <MarkerDot key={i} pos={positions[i]} highlight={i === 3}>
                  <span className="font-display text-base font-medium">{t(q.t)}</span>
                  <span className="mt-1 block max-w-[8rem] text-[11px] leading-tight text-current/70">
                    {t(q.d)}
                  </span>
                </MarkerDot>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Price ladder */}
        <ChartFrame title={t(c.ladderTitle)} sourceId="wwdAugustinusBader" dark>
          <PriceLadder data={priceLadder} />
        </ChartFrame>
      </div>

      <Provocation>{t(c.provocation)}</Provocation>

      <SourceList ids={["wwdAugustinusBader", "statistaPrestige"]} />
    </Section>
  );
}

/* Small labelled marker inside the quadrant map. */
function MarkerDot({
  pos,
  highlight,
  children,
}: {
  pos: { left: string; bottom: string };
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`absolute max-w-[9rem] -translate-x-1/2 translate-y-1/2 rounded-lg p-2 text-center ${
        highlight ? "text-gold" : "text-sand/80"
      }`}
      style={{ left: pos.left, bottom: pos.bottom }}
    >
      <span
        className={`mx-auto mb-1.5 block h-2.5 w-2.5 rounded-full ${
          highlight ? "bg-gold" : "bg-sand/40"
        }`}
      />
      {children}
    </div>
  );
}
