import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brand Strategy Review — Science · Luxury · Desire · Growth",
  description:
    "An independent strategic review for a premium beauty house. Science · Luxury · Desire · Growth. Bilingual EN-UK / PT-BR.",
  keywords: [
    "brand strategy",
    "premium beauty",
    "luxury skincare",
    "market analysis",
    "beauty industry",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B2B22",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased grain">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
