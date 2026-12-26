"use client";

import React, { useEffect, useState } from "react";
import { Menu, Moon, Search, Sun, Terminal, Volume2, VolumeX, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Magnetic } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useSound } from "@/context/SoundContext";
import { useTheme } from "@/context/ThemeContext";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export default function Navbar({
  onOpenCommand,
  onOpenTerminal,
}: {
  onOpenCommand: () => void;
  onOpenTerminal?: () => void;
}) {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { enabled: soundOn, toggleSound } = useSound();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 transition-all duration-300 sm:px-6 md:px-10 md:pt-0">
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "mt-0 h-14 max-w-6xl rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] px-4 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.55)] backdrop-blur-2xl md:mt-3 md:px-6"
            : "h-16 max-w-7xl border border-transparent bg-transparent px-2 sm:px-0"
        }`}
      >
        <a
          href="#top"
          className="font-display shrink-0 text-lg font-bold tracking-tight text-[var(--text-primary)] transition hover:opacity-75"
        >
          {PROFILE.brand}
        </a>

        <nav className="hidden items-center gap-6 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative whitespace-nowrap py-1 text-sm transition ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label[lang]}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[var(--text-primary)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {/* Unified Glass Utility Pill Group */}
          <div className="flex items-center gap-0.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              title="Command Palette (Ctrl+K)"
              className="hidden h-7 items-center gap-1 rounded-full px-2 font-mono text-[10px] text-[var(--text-muted)] transition hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] lg:inline-flex"
            >
              <Search className="h-3 w-3" />
              <span>⌘K</span>
            </button>

            {onOpenTerminal && (
              <button
                type="button"
                onClick={onOpenTerminal}
                aria-label="Open interactive terminal"
                title="Terminal (Ctrl+`)"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] transition hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              >
                <Terminal className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? "Matikan efek suara" : "Aktifkan efek suara"}
              title={soundOn ? "Efek Suara: ON" : "Efek Suara: OFF"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] transition hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] transition hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {/* Language Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] p-0.5 font-mono text-[10px]"
          >
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-full px-2.5 py-1 uppercase transition ${
                  lang === code
                    ? "bg-[var(--btn-bg)] font-semibold text-[var(--btn-text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <Magnetic strength={0.18}>
            <a
              href="#contact"
              className="btn-shine inline-flex rounded-full bg-[var(--btn-bg)] px-4 py-1.5 text-sm font-medium text-[var(--btn-text)] transition hover:bg-[var(--btn-hover)]"
            >
              {lang === "id" ? "Hubungi" : "Contact"}
            </a>
          </Magnetic>
        </div>

        {/* Mobile Controls (guaranteed to fit cleanly inside 360–390px) */}
        <div className="flex shrink-0 items-center gap-1.5 md:hidden">
          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open terminal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-primary)]"
            >
              <Terminal className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-primary)]"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-primary)]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-md rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-nav)] px-5 pb-5 pt-3 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-1.5 text-base text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {link.label[lang]}
                </a>
              ))}
              <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] p-0.5 font-mono text-[11px]">
                    {(["id", "en"] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        className={`rounded-full px-3 py-1 uppercase transition ${
                          lang === code
                            ? "bg-[var(--btn-bg)] font-semibold text-[var(--btn-text)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label="Toggle UI audio"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-secondary)]"
                  >
                    {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  </button>
                </div>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-shine rounded-full bg-[var(--btn-bg)] px-5 py-2 text-sm font-medium text-[var(--btn-text)]"
                >
                  {lang === "id" ? "Hubungi" : "Contact"}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
