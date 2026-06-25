"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { CountUp } from "./CountUp";
import { SourceTag } from "./SourceTag";
import type { SOURCES } from "@/content/data";

export function StatCard({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  label,
  sub,
  sourceId,
  index = 0,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: ReactNode;
  sub?: ReactNode;
  sourceId?: keyof typeof SOURCES;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="glass flex flex-col rounded-2xl p-6 sm:p-7"
    >
      <span className="font-display text-4xl font-light leading-none text-gold sm:text-5xl">
        <CountUp to={value} decimals={decimals} prefix={prefix} suffix={suffix} />
      </span>
      <span className="mt-3 text-sm font-medium leading-snug text-sand">
        {label}
      </span>
      {sub && <span className="mt-1 text-xs text-sand/60">{sub}</span>}
      {sourceId && <SourceTag id={sourceId} className="mt-4" />}
    </motion.div>
  );
}
