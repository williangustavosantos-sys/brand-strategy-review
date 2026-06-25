"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";
import { chartTheme, ChartTooltip } from "./ChartFrame";

const axis = {
  stroke: "rgba(243,232,201,0.4)",
  fontSize: 12,
  tickLine: false,
  axisLine: false,
};

/* Global beauty market trajectory — area chart that grows on reveal. */
export function MarketAreaChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartTheme.gold} stopOpacity={0.5} />
            <stop offset="100%" stopColor={chartTheme.gold} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <XAxis dataKey="label" {...axis} />
        <YAxis {...axis} width={48} />
        <Tooltip content={<ChartTooltip suffix=" bn" />} cursor={{ stroke: chartTheme.gold, strokeOpacity: 0.3 }} />
        <Area
          type="monotone"
          dataKey="value"
          name="USD bn"
          stroke={chartTheme.gold}
          strokeWidth={2.5}
          fill="url(#goldFill)"
          animationDuration={1800}
          animationEasing="ease-out"
          dot={{ r: 3, fill: chartTheme.gold, strokeWidth: 0 }}
          activeDot={{ r: 5, fill: chartTheme.goldLight }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

/* Horizontal CAGR bars that grow from the left. */
export function CagrBars({ data }: { data: { category: string; cagr: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 36, left: 8, bottom: 4 }}
        barCategoryGap={18}
      >
        <XAxis type="number" hide domain={[0, "dataMax + 2"]} />
        <YAxis
          type="category"
          dataKey="category"
          {...axis}
          width={90}
          tick={{ fill: chartTheme.sand, fontSize: 13 }}
        />
        <Tooltip content={<ChartTooltip suffix="% CAGR" />} cursor={{ fill: "rgba(243,232,201,0.04)" }} />
        <Bar
          dataKey="cagr"
          name="CAGR"
          radius={[0, 6, 6, 0]}
          animationDuration={1500}
          animationEasing="ease-out"
        >
          {data.map((_, i) => (
            <Cell key={i} fill={i === 0 ? chartTheme.gold : "rgba(200,169,106,0.45)"} />
          ))}
          <LabelList
            dataKey="cagr"
            position="right"
            formatter={(v: number) => `${v}%`}
            fill={chartTheme.sand}
            fontSize={13}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/* A single value/volume donut. */
export function DonutCompare({
  data,
  centerLabel,
  centerValue,
}: {
  data: { name: string; value: number }[];
  centerLabel: string;
  centerValue: string;
}) {
  return (
    <div className="relative h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius="68%"
            outerRadius="92%"
            startAngle={90}
            endAngle={-270}
            paddingAngle={2}
            stroke="none"
            animationDuration={1500}
          >
            <Cell fill={chartTheme.gold} />
            <Cell fill="rgba(243,232,201,0.12)" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-light text-gold sm:text-5xl">
          {centerValue}
        </span>
        <span className="mt-1 max-w-[8rem] text-center text-[11px] uppercase tracking-wider text-sand/70">
          {centerLabel}
        </span>
      </div>
    </div>
  );
}

/* Price-ladder bars showing what people actually pay. */
export function PriceLadder({ data }: { data: { brand: string; price: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 48, left: 8, bottom: 4 }}
        barCategoryGap={16}
      >
        <XAxis type="number" hide domain={[0, 430]} />
        <YAxis
          type="category"
          dataKey="brand"
          {...axis}
          width={150}
          tick={{ fill: chartTheme.sand, fontSize: 12 }}
        />
        <Tooltip content={<ChartTooltip prefix="$" />} cursor={{ fill: "rgba(243,232,201,0.04)" }} />
        <Bar
          dataKey="price"
          name="USD / 50ml"
          radius={[0, 6, 6, 0]}
          animationDuration={1600}
        >
          {data.map((_, i) => (
            <Cell
              key={i}
              fill={
                i === data.length - 1
                  ? chartTheme.gold
                  : `rgba(200,169,106,${0.3 + i * 0.18})`
              }
            />
          ))}
          <LabelList
            dataKey="price"
            position="right"
            formatter={(v: number) => `$${v}`}
            fill={chartTheme.sand}
            fontSize={12}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/* Loyalty spend-uplift bars. */
export function UpliftBars({ data }: { data: { metric: string; uplift: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 24, right: 8, left: -16, bottom: 0 }} barCategoryGap={48}>
        <XAxis dataKey="metric" {...axis} tick={{ fill: chartTheme.sand, fontSize: 13 }} />
        <YAxis {...axis} width={40} domain={[0, 60]} />
        <Tooltip content={<ChartTooltip prefix="+" suffix="% spend" />} cursor={{ fill: "rgba(243,232,201,0.04)" }} />
        <Bar dataKey="uplift" name="Uplift" radius={[6, 6, 0, 0]} animationDuration={1500}>
          <Cell fill="rgba(200,169,106,0.5)" />
          <Cell fill={chartTheme.gold} />
          <LabelList
            dataKey="uplift"
            position="top"
            formatter={(v: number) => `+${v}%`}
            fill={chartTheme.gold}
            fontSize={15}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
