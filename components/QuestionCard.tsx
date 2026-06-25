"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import type { Bi } from "@/content/copy";

export function QuestionCard({
  index,
  q,
  why,
  hint,
}: {
  index: number;
  q: Bi;
  why: Bi;
  hint: string;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <motion.button
      onClick={() => setOpen((o) => !o)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border p-7 text-left transition-all duration-500 ${
        open
          ? "border-gold/50 bg-forest-light/40"
          : "border-gold/15 bg-forest-light/20 hover:border-gold/40 hover:bg-forest-light/30"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-display text-sm text-gold/50">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors group-hover:border-gold">
          {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </span>
      </div>

      <h3 className="mt-4 font-display text-xl font-light leading-snug text-sand sm:text-2xl">
        {t(q)}
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="why"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 border-t border-gold/15 pt-4">
              <p className="eyebrow mb-2">{t({ en: "Why it matters", pt: "Por que importa" })}</p>
              <p className="text-sm leading-relaxed text-sand/80">{t(why)}</p>
            </div>
          </motion.div>
        ) : (
          <span className="mt-5 text-xs uppercase tracking-wider text-gold/50">
            {hint}
          </span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
