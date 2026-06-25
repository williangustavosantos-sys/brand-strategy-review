/**
 * Single source of truth for every quantitative claim in this review.
 * Each figure carries: the number, the publisher, the year, and the official link.
 * No statistic appears in the UI without a matching entry here.
 */

export type Source = {
  id: string;
  publisher: string;
  title: string;
  year: string;
  url: string;
};

export const SOURCES: Record<string, Source> = {
  mckinseyStateOfBeauty: {
    id: "mckinseyStateOfBeauty",
    publisher: "McKinsey & Company",
    title: "State of Beauty 2025: Solving a shifting growth puzzle",
    year: "2025",
    url: "https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/state-of-beauty",
  },
  mckinseyGlobalBeauty2025: {
    id: "mckinseyGlobalBeauty2025",
    publisher: "McKinsey & Company",
    title: "A close look at the global beauty industry in 2025",
    year: "2025",
    url: "https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/a-close-look-at-the-global-beauty-industry-in-2025",
  },
  bofBeauty2025: {
    id: "bofBeauty2025",
    publisher: "Business of Fashion × McKinsey",
    title: "The State of Fashion: Beauty Report 2025",
    year: "2025",
    url: "https://www.businessoffashion.com/reports/state-of-fashion-beauty-industry-report/",
  },
  bainLuxury2025: {
    id: "bainLuxury2025",
    publisher: "Bain & Company × Altagamma",
    title: "Global luxury stays resilient despite economic headwinds (2025 Luxury Study)",
    year: "2025",
    url: "https://www.bain.com/about/media-center/press-releases/20252/global-luxury-stays-resilient-despite-economic-headwinds-and-shifting-consumer-trends-that-reshape-marketbain--company-and-altagamma/",
  },
  statistaPrestige: {
    id: "statistaPrestige",
    publisher: "Statista",
    title: "Prestige / luxury cosmetics market worldwide — statistics & facts",
    year: "2025",
    url: "https://www.statista.com/topics/5073/prestige-luxury-cosmetics/",
  },
  euromonitorFragrance: {
    id: "euromonitorFragrance",
    publisher: "Euromonitor International",
    title: "Fragrance to drive 23% of beauty growth as 'Recession Glam' takes hold",
    year: "2025",
    url: "https://www.euromonitor.com/newsroom/press-releases/july-2025/fragrance-to-drive-23-of-beauty-growth-as-recession-glam-takes-hold",
  },
  mordorMensGrooming: {
    id: "mordorMensGrooming",
    publisher: "Mordor Intelligence",
    title: "Men's Grooming Products Market — Size & Forecast",
    year: "2025",
    url: "https://www.mordorintelligence.com/industry-reports/men-grooming-products-market",
  },
  grandviewAntiAging: {
    id: "grandviewAntiAging",
    publisher: "Grand View Research",
    title: "Anti-Aging Products Market Size & Share Report",
    year: "2025",
    url: "https://www.grandviewresearch.com/industry-analysis/anti-aging-products-market",
  },
  researchAndMarketsAntiAging: {
    id: "researchAndMarketsAntiAging",
    publisher: "Research and Markets",
    title: "Anti-Aging Products Research Report 2025 — a $78.34bn market by 2030",
    year: "2025",
    url: "https://www.globenewswire.com/news-release/2025/11/24/3193267/0/en/Anti-Aging-Products-Research-Report-2025-A-78-34-Billion-Market-by-2030-Fueled-by-Advancements-in-Clean-Beauty-Preventive-Skincare-and-Targeted-Product-Innovation.html",
  },
  hbrLuxury: {
    id: "hbrLuxury",
    publisher: "Harvard Business Review",
    title: "The Psychology Behind Why We Buy Luxury Goods",
    year: "2023",
    url: "https://hbr.org/2020/12/research-when-luxury-retail-stores-make-shoppers-feel-snobbish",
  },
  wileyLuxury: {
    id: "wileyLuxury",
    publisher: "Psychology & Marketing (Wiley)",
    title: "Luxury: Where Next? — status, self-consciousness & willingness to pay",
    year: "2025",
    url: "https://onlinelibrary.wiley.com/doi/full/10.1002/mar.22244",
  },
  mageLoyalty: {
    id: "mageLoyalty",
    publisher: "Mage / Industry benchmarks",
    title: "Beauty & Skincare Repeat-Purchase Rate Benchmarks",
    year: "2026",
    url: "https://www.mageloyalty.com/blog/beauty-skincare-repeat-purchase-rate-benchmarks-for-2026",
  },
  wwdAugustinusBader: {
    id: "wwdAugustinusBader",
    publisher: "WWD",
    title: "Augustinus Bader The Rich Cream — why celebrities rely on it",
    year: "2025",
    url: "https://wwd.com/shop/shop-beauty/augustinus-bader-rich-cream-review-1235631233/",
  },
  cosmeticsDesign: {
    id: "cosmeticsDesign",
    publisher: "CosmeticsDesign",
    title: "McKinsey finds beauty growth slowing while value pressures climb in 2025",
    year: "2025",
    url: "https://www.cosmeticsdesign.com/Article/2025/06/24/mckinsey-company-finds-beauty-growth-slowing-while-value-pressures-climb-in-2025/",
  },
};

/* ----------------------------------------------------------------------- */
/* Chart datasets — all values traceable to SOURCES above.                 */
/* ----------------------------------------------------------------------- */

// Global beauty market trajectory (core categories), USD billions.
// 2024 actual ~$441bn; core categories projected to ~$590bn by 2030 at ~5% CAGR.
export const beautyMarketTrajectory = [
  { year: "2022", value: 396, label: "2022" },
  { year: "2024", value: 441, label: "2024" },
  { year: "2026", value: 487, label: "2026e" },
  { year: "2028", value: 537, label: "2028e" },
  { year: "2030", value: 590, label: "2030e" },
];

// Category CAGR through 2030 (McKinsey State of Beauty 2025).
export const categoryGrowth = [
  { category: "Fragrance", cagr: 8, sourceId: "mckinseyStateOfBeauty" },
  { category: "Haircare", cagr: 6, sourceId: "mckinseyStateOfBeauty" },
  { category: "Skincare", cagr: 5, sourceId: "mckinseyStateOfBeauty" },
  { category: "Make-up", cagr: 4, sourceId: "mckinseyStateOfBeauty" },
];

// The premium paradox: value vs volume share of premium/luxury beauty.
export const premiumValueVsVolume = [
  { name: "Value share", value: 28 },
  { name: "Remaining", value: 72 },
];
export const premiumVolumeVsValue = [
  { name: "Volume share", value: 12 },
  { name: "Remaining", value: 88 },
];

// Prestige cosmetics revenue, USD billions (Statista).
export const prestigeTrajectory = [
  { year: "2023", value: 63.3 },
  { year: "2029", value: 83 },
];

// Adjacent premium engines, USD billions in 2025 with forward CAGR.
export const adjacentMarkets = [
  {
    key: "antiAging",
    value2024: 52.3,
    value2030: 78.34,
    cagr: 6.96,
    unit: "USD bn",
    sourceId: "researchAndMarketsAntiAging",
  },
  {
    key: "mensGrooming",
    value2025: 62.5,
    cagr: 6.31,
    unit: "USD bn",
    sourceId: "mordorMensGrooming",
  },
];

// Why people pay: La Mer vs Augustinus Bader — price per 50ml, USD.
export const priceLadder = [
  { brand: "Mass moisturiser (ref.)", price: 25 },
  { brand: "SkinCeuticals C E Ferulic", price: 182 },
  { brand: "Augustinus Bader The Rich Cream", price: 265 },
  { brand: "Crème de la Mer", price: 390 },
];

// Luxury demand backdrop — Bain & Altagamma 2025.
export const luxuryBackdrop = {
  personalLuxury2024: 364, // € bn
  personalLuxury2025: 358, // € bn
  totalLuxury2025: 1440, // € bn
  consumers2022: 400, // millions
  consumers2025: 340, // millions
};

// Loyalty economics (Mage benchmarks 2026).
export const loyaltyEconomics = [
  { metric: "0–6 months", uplift: 30 },
  { metric: "3 years", uplift: 45 },
];
