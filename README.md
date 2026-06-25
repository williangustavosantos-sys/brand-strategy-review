# Brand Strategy Review · Análise Estratégica da Marca

**Science · Luxury · Desire · Growth** — _Ciência · Luxo · Desejo · Crescimento_

A premium, fully bilingual (🇬🇧 EN-UK / 🇧🇷 PT-BR) interactive web experience for an independent brand-strategy review of a new premium beauty house. Built as a strategic consultancy deliverable — critical by design, data-led, and every statistic carries its official source.

---

## ✨ Highlights

- **16 narrative sections** — from market context to a final strategic recommendation.
- **Natively bilingual** — every line written by hand in British English and Brazilian Portuguese (no machine translation). Toggle EN/PT anywhere; preference is remembered.
- **Critical, not celebratory** — the deck stress-tests the project, raises blind spots, and ends with six provocations for the founder.
- **Live data visualisations** (Recharts) that grow on scroll: market trajectory, category CAGR, premium value-vs-volume, the price ladder, loyalty economics.
- **Every figure is sourced** — McKinsey, Bain & Company, Euromonitor, Statista, Business of Fashion, Mordor Intelligence, Grand View Research and more, each with a clickable official link and year.
- **Premium motion** — silky reveals, animated counters, a discreet menu, and a side progress rail (Framer Motion).
- **Fully responsive** — laptop, iPad and mobile.

## 🎨 Design language

| Token | Hex | Use |
| --- | --- | --- |
| Forest | `#0B2B22` | Primary background |
| Premium Beige | `#F3E8C9` | Light sections / text on dark |
| Gold | `#C8A96A` | Accents, data, rules |

Typography: **Cormorant Garamond** (display serif) + **Inter** (sans). Inspired by Apple, Chanel, Hermès, Aesop and Japanese minimalism — generous white space, quiet confidence, nothing loud.

## 🧱 Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)
- [Lucide Icons](https://lucide.dev/)

## 🚀 Getting started

```bash
# 1. install
npm install

# 2. run locally
npm run dev
# → http://localhost:3000

# 3. production build
npm run build && npm start
```

## ☁️ Deploy to Vercel

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com/new), **Import** the repository.
3. Framework preset is auto-detected as **Next.js** — no configuration needed.
4. Click **Deploy**.

## 📁 Project structure

```
.
├── app/
│   ├── layout.tsx          # Fonts, metadata, LanguageProvider
│   ├── page.tsx            # Section composition
│   └── globals.css         # Theme, grain, shimmer, scrollbar
├── components/
│   ├── LanguageProvider.tsx# EN/PT context + persistence
│   ├── LanguageToggle.tsx
│   ├── Navigation.tsx      # Top bar, progress rail, menu overlay
│   ├── QuestionCard.tsx    # Interactive founder questions
│   ├── ui/                 # Section, Reveal, StatCard, CountUp, SourceTag
│   ├── charts/             # ChartFrame + Recharts visualisations
│   └── sections/           # 16 section components
└── content/
    ├── copy.ts             # All bilingual copy (EN/PT)
    └── data.ts             # Chart datasets + SOURCES registry
```

## 📚 Sources

All data is attributed in-app with clickable links. Primary references include McKinsey & Company (_State of Beauty 2025_), Bain & Company × Altagamma (_2025 Luxury Study_), Euromonitor International, Statista, Business of Fashion, Mordor Intelligence, Grand View Research and Research and Markets. Market estimates vary between research houses; ranges are noted where relevant.

> This document is an independent review intended to provoke strategic debate. It does not constitute investment advice.

---

_Prepared as a strategic consultancy deliverable. Built with Next.js._
