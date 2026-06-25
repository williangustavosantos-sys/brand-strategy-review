"use client";

import { useRef, type ReactNode } from "react";
import { useInView, motion } from "framer-motion";
import { SourceTag } from "@/components/ui/SourceTag";
import type { SOURCES } from "@/content/data";

/**
 * Wraps a chart: provides a titled frame and only mounts the chart
 * once it scrolls into view, so Recharts' grow animation plays on reveal.
 */
export function ChartFrame({
  title,
  sourceId,
  children,
  height = 320,
  dark = false,
}: {
  title: string;
  sourceId?: keyof typeof SOURCES;
  children: ReactNode;
  height?: number;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl p-6 sm:p-8 ${
        dark ? "glass-dark" : "glass"
      }`}
    >
      <p className="eyebrow mb-6">{title}</p>
      <div style={{ height }} className="w-full">
        {inView && children}
      </div>
      {sourceId && <SourceTag id={sourceId} className="mt-5" />}
    </motion.div>
  );
}

export const chartTheme = {
  gold: "#C8A96A",
  goldLight: "#D9C193",
  sand: "#F3E8C9",
  sandDim: "rgba(243,232,201,0.55)",
  grid: "rgba(243,232,201,0.10)",
  forest: "#0B2B22",
};

export function ChartTooltip({ active, payload, label, suffix = "" }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-gold/30 bg-forest-dark/95 px-3 py-2 text-xs backdrop-blur">
      {label && <p className="mb-1 font-medium text-sand">{label}</p>}
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-gold">
          {p.name && <span className="text-sand/70">{p.name}: </span>}
          {typeof p.value === "number"
            ? p.value.toLocaleString("en-GB")
            : p.value}
          {suffix}
        </p>
      ))}
    </div>
  );
}
