"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "@/content/copy";
import { useLang } from "@/components/LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

export function Navigation() {
  const { t } = useLang();
  const [active, setActive] = useState("intro");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Track active section + whether the page has scrolled past the hero.
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]")
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.getAttribute("data-section") || "intro");
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const activeIndex = NAV.findIndex((n) => n.id === active);

  return (
    <>
      {/* Top scroll-progress hairline */}
      <motion.div
        className="fixed left-0 top-0 z-[70] h-[2px] origin-left bg-gold"
        style={{ scaleX: progress }}
      />

      {/* Top bar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-forest-dark/70 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 sm:px-10">
          <button
            onClick={() => go("intro")}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="font-display text-base font-medium tracking-wide text-sand">
              Brand Strategy Review
            </span>
          </button>

          <div className="flex items-center gap-3">
            <LanguageToggle compact />
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-sand/80 transition-colors hover:border-gold hover:text-gold"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Side progress rail (desktop) */}
      <nav className="fixed right-7 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
        <ul className="flex flex-col items-end gap-3">
          {NAV.map((n, i) => {
            const isActive = i === activeIndex;
            return (
              <li key={n.id} className="group flex items-center gap-3">
                <span
                  className={`pointer-events-none whitespace-nowrap text-[10px] uppercase tracking-wider opacity-0 transition-all duration-300 group-hover:opacity-100 ${
                    isActive ? "text-gold" : "text-sand/60"
                  }`}
                >
                  {t(n.label)}
                </span>
                <button
                  onClick={() => go(n.id)}
                  aria-label={t(n.label)}
                  className="relative flex h-3 items-center"
                >
                  <span
                    className={`block rounded-full transition-all duration-500 ${
                      isActive
                        ? "h-2.5 w-2.5 bg-gold"
                        : "h-1.5 w-1.5 bg-sand/30 group-hover:bg-sand/60"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Full menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[80] bg-forest-dark/95 backdrop-blur-2xl"
          >
            <div className="mx-auto flex h-full max-w-content flex-col px-6 py-6 sm:px-10">
              <div className="flex items-center justify-between">
                <span className="eyebrow">{t({ en: "Contents", pt: "Índice" })}</span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-sand/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 items-center">
                <ul className="grid w-full grid-cols-1 gap-x-10 gap-y-1 sm:grid-cols-2">
                  {NAV.map((n, i) => (
                    <motion.li
                      key={n.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.025, duration: 0.5 }}
                    >
                      <button
                        onClick={() => go(n.id)}
                        className="group flex w-full items-baseline gap-4 border-b border-gold/10 py-3 text-left transition-colors hover:border-gold/40"
                      >
                        <span className="font-display text-sm text-gold/50">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display text-xl font-light transition-colors sm:text-2xl ${
                            i === activeIndex
                              ? "text-gold"
                              : "text-sand group-hover:text-gold"
                          }`}
                        >
                          {t(n.label)}
                        </span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4">
                <span className="text-xs text-sand/50">
                  Science · Luxury · Desire · Growth
                </span>
                <LanguageToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
