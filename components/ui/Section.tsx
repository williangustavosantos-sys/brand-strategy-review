"use client";

import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Theme = "forest" | "sand" | "deep";

const themes: Record<Theme, string> = {
  forest: "bg-forest text-sand",
  deep: "bg-forest-dark text-sand",
  sand: "bg-sand text-forest",
};

export function Section({
  id,
  theme = "forest",
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  theme?: Theme;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-section={id}
      className={`relative scroll-mt-0 overflow-hidden px-6 py-24 sm:px-10 md:py-32 ${themes[theme]} ${className}`}
    >
      <div className="mx-auto w-full max-w-content">
        {(eyebrow || title) && (
          <header className="mb-12 md:mb-16">
            {eyebrow && (
              <Reveal>
                <p className="eyebrow mb-5">{eyebrow}</p>
              </Reveal>
            )}
            {title && (
              <Reveal index={1}>
                <h2 className="max-w-4xl font-display text-3xl font-light leading-[1.08] tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-[3.4rem]">
                  {title}
                </h2>
              </Reveal>
            )}
            <Reveal index={2}>
              <div className="gold-rule mt-8 h-px w-24" />
            </Reveal>
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/** A measured lead paragraph used under most section headers. */
export function Lead({ children }: { children: ReactNode }) {
  return (
    <Reveal index={3}>
      <p className="max-w-3xl text-lg font-light leading-relaxed opacity-90 sm:text-xl">
        {children}
      </p>
    </Reveal>
  );
}

/** A pull-quote style provocation block — the critical voice of the review. */
export function Provocation({
  children,
  theme = "forest",
}: {
  children: ReactNode;
  theme?: Theme;
}) {
  const accent = theme === "sand" ? "border-gold/40" : "border-gold/40";
  return (
    <Reveal>
      <blockquote
        className={`mt-14 max-w-3xl border-l-2 ${accent} pl-6 sm:pl-8`}
      >
        <p className="font-display text-xl font-light italic leading-snug text-gold sm:text-2xl md:text-[1.7rem]">
          {children}
        </p>
      </blockquote>
    </Reveal>
  );
}
