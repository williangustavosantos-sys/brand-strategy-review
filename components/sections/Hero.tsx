"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { COPY } from "@/content/copy";

export function Hero() {
  const { t } = useLang();

  const go = () =>
    document.getElementById("context")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="intro"
      data-section="intro"
      className="relative flex min-h-screen items-center overflow-hidden bg-forest-dark px-6 sm:px-10"
    >
      {/* Ambient gold aura */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
        className="pointer-events-none absolute -right-40 top-1/4 h-[42rem] w-[42rem] rounded-full bg-gold/10 blur-[120px]"
      />
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 3 }}
        className="pointer-events-none absolute -left-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-forest-muted/40 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-content">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="eyebrow mb-8"
        >
          {t(COPY.hero.eyebrow)}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl font-display text-5xl font-light leading-[1.02] tracking-tight text-sand text-balance sm:text-7xl md:text-8xl"
        >
          {t(COPY.meta.title)}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 font-display text-xl tracking-wide sm:text-2xl"
        >
          <span className="shimmer-text">{t(COPY.meta.subtitle)}</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="gold-rule mt-10 h-px w-full max-w-xl origin-left"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95 }}
          className="mt-10 max-w-2xl text-lg font-light leading-relaxed text-sand/85 sm:text-xl"
        >
          {t(COPY.hero.lead)}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-6 max-w-xl text-sm italic leading-relaxed text-gold/70"
        >
          {t(COPY.hero.note)}
        </motion.p>

        <motion.button
          onClick={go}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="group mt-14 inline-flex items-center gap-3 text-sm uppercase tracking-luxe text-sand/80 transition-colors hover:text-gold"
        >
          {t(COPY.hero.scroll)}
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 transition-all duration-500 group-hover:border-gold group-hover:bg-gold/10">
            <ArrowDown className="h-4 w-4 animate-floaty" />
          </span>
        </motion.button>
      </div>
    </section>
  );
}
