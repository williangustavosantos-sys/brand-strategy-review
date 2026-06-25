"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ChartFrame } from "@/components/charts/ChartFrame";
import { DonutCompare, MarketAreaChart } from "@/components/charts/Charts";
import { SourceTag } from "@/components/ui/SourceTag";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import {
  premiumValueVsVolume,
  premiumVolumeVsValue,
  prestigeTrajectory,
} from "@/content/data";

export function PremiumMarket() {
  const { t } = useLang();
  const c = COPY.premium;

  const prestigeData = prestigeTrajectory.map((d) => ({ ...d, label: d.year }));

  return (
    <Section id="premium" theme="forest" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <ChartFrame title={t(c.valueLabel)} sourceId="statistaPrestige">
          <DonutCompare
            data={premiumValueVsVolume}
            centerValue="28%"
            centerLabel={t({ en: "of all beauty value", pt: "de todo o valor da beleza" })}
          />
        </ChartFrame>
        <ChartFrame title={t(c.volumeLabel)} sourceId="statistaPrestige">
          <DonutCompare
            data={premiumVolumeVsValue}
            centerValue="12%"
            centerLabel={t({ en: "of all units sold", pt: "das unidades vendidas" })}
          />
        </ChartFrame>
      </div>

      <Reveal>
        <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-relaxed text-sand/80">
          {t({
            en: "Premium is roughly one in eight products — but more than one in four pounds of value. Margin per gram, not units per shelf.",
            pt: "Premium é cerca de um a cada oito produtos — mas mais de um a cada quatro reais de valor. Margem por grama, não unidades por prateleira.",
          })}
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <ChartFrame title={t(c.trajTitle)} sourceId="statistaPrestige">
          <MarketAreaChart data={prestigeData} />
        </ChartFrame>

        <div className="flex flex-col gap-5">
          <Reveal>
            <p className="eyebrow">{t(c.adjacentTitle)}</p>
          </Reveal>
          <Reveal index={1}>
            <div className="glass rounded-2xl p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-light text-sand">
                  {t(c.antiAging.label)}
                </h3>
                <span className="font-display text-2xl text-gold">~7%</span>
              </div>
              <p className="mt-2 text-sm text-sand/75">{t(c.antiAging.text)}</p>
              <SourceTag id="researchAndMarketsAntiAging" className="mt-3" />
            </div>
          </Reveal>
          <Reveal index={2}>
            <div className="glass rounded-2xl p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-light text-sand">
                  {t(c.mensGrooming.label)}
                </h3>
                <span className="font-display text-2xl text-gold">~7.5%</span>
              </div>
              <p className="mt-2 text-sm text-sand/75">{t(c.mensGrooming.text)}</p>
              <SourceTag id="mordorMensGrooming" className="mt-3" />
            </div>
          </Reveal>
        </div>
      </div>

      <Provocation>{t(c.provocation)}</Provocation>
    </Section>
  );
}
