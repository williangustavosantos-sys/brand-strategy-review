"use client";

import { Section, Lead, Provocation } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { StatCard } from "@/components/ui/StatCard";
import { ChartFrame } from "@/components/charts/ChartFrame";
import { UpliftBars } from "@/components/charts/Charts";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";
import { loyaltyEconomics } from "@/content/data";

export function Loyalty() {
  const { t } = useLang();
  const c = COPY.loyalty;

  return (
    <Section id="loyalty" theme="deep" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <ChartFrame title={t(c.upliftTitle)} sourceId="mageLoyalty" dark>
          <UpliftBars data={loyaltyEconomics} />
        </ChartFrame>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <StatCard
            value={25}
            suffix="%"
            label={t({ en: "Average retention in beauty", pt: "Retenção média na beleza" })}
            sub={t({ en: "typical range 20–30%", pt: "faixa típica de 20–30%" })}
            sourceId="mageLoyalty"
          />
          <StatCard
            value={45}
            prefix="+"
            suffix="%"
            label={t({ en: "Spend after 3 years", pt: "Gasto após 3 anos" })}
            sub={t({ en: "from repeat customers", pt: "de clientes recorrentes" })}
            sourceId="mageLoyalty"
            index={1}
          />
          <div className="sm:col-span-2">
            <div className="glass-dark flex flex-col gap-3 rounded-2xl p-6">
              <p className="eyebrow">{t({ en: "Repurchase mechanics", pt: "Mecânica de recompra" })}</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {c.mechanics.map((m, i) => (
                  <Reveal key={i} index={i}>
                    <div>
                      <h4 className="font-display text-lg font-light text-gold">{t(m.t)}</h4>
                      <p className="mt-0.5 text-xs text-sand/70">{t(m.d)}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Provocation>{t(c.provocation)}</Provocation>
    </Section>
  );
}
