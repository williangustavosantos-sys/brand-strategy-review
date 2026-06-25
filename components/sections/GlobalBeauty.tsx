"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { StatCard } from "@/components/ui/StatCard";
import { ChartFrame } from "@/components/charts/ChartFrame";
import { MarketAreaChart, CagrBars } from "@/components/charts/Charts";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { beautyMarketTrajectory, categoryGrowth } from "@/content/data";

export function GlobalBeauty() {
  const { t } = useLang();
  const c = COPY.globalBeauty;

  return (
    <Section id="global-beauty" theme="deep" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        <StatCard
          value={441}
          prefix="$"
          suffix="bn"
          label={t({ en: "Global beauty market, 2024", pt: "Mercado global de beleza, 2024" })}
          sourceId="mckinseyGlobalBeauty2025"
          index={0}
        />
        <StatCard
          value={590}
          prefix="$"
          suffix="bn"
          label={t({ en: "Core categories by 2030", pt: "Categorias centrais até 2030" })}
          sourceId="mckinseyStateOfBeauty"
          index={1}
        />
        <StatCard
          value={5}
          suffix="%"
          label={t({ en: "Expected CAGR to 2030", pt: "CAGR esperado até 2030" })}
          sub={t({ en: "down from ~7% in 2022–24", pt: "ante ~7% em 2022–24" })}
          sourceId="mckinseyStateOfBeauty"
          index={2}
        />
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <ChartFrame title={t(c.chartTitle)} sourceId="mckinseyStateOfBeauty" dark>
          <MarketAreaChart data={beautyMarketTrajectory} />
        </ChartFrame>
        <ChartFrame title={t(c.cagrTitle)} sourceId="mckinseyStateOfBeauty" dark>
          <CagrBars data={categoryGrowth} />
        </ChartFrame>
      </div>

      <Reveal>
        <div className="mt-10 max-w-3xl border-l-2 border-gold/30 pl-6">
          <p className="text-base leading-relaxed text-sand/85">{t(c.insight)}</p>
          <a
            href="https://www.euromonitor.com/newsroom/press-releases/july-2025/fragrance-to-drive-23-of-beauty-growth-as-recession-glam-takes-hold"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-xs text-gold/70 underline-offset-4 hover:text-gold hover:underline"
          >
            {t({ en: "Source", pt: "Fonte" })}: Euromonitor International · 2025 — Fragrance to drive 23% of beauty growth
          </a>
        </div>
      </Reveal>

      <Provocation>
        {t({
          en: "Healthy at the headline, brutal in the detail: pick the current you swim in, or the market will pick for you.",
          pt: "Saudável no título, brutal no detalhe: escolha a corrente em que você nada, ou o mercado escolhe por você.",
        })}
      </Provocation>
    </Section>
  );
}
