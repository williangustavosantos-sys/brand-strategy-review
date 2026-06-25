"use client";

import { Section, Lead } from "@/components/ui/Section";
import { QuestionCard } from "@/components/QuestionCard";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";

export function StrategicQuestions() {
  const { t } = useLang();
  const c = COPY.questions;

  return (
    <Section id="questions" theme="deep" eyebrow={t(c.eyebrow)} title={t(c.title)}>
      <Lead>{t(c.body)}</Lead>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {c.items.map((item, i) => (
          <QuestionCard
            key={i}
            index={i}
            q={item.q}
            why={item.why}
            hint={t(c.tapHint)}
          />
        ))}
      </div>
    </Section>
  );
}
