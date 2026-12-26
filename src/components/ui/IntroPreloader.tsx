"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const SESSION_KEY = "abrar-intro-seen";

/**
 * Ultra-fast (~0.85s) monochrome curtain intro played once per browser session.
 * Skipped automatically under `prefers-reduced-motion: reduce`.
 * Always starts hidden in SSR HTML so crawlers and slow connections never see a blocked page.
 */
export default function IntroPreloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Skip intro when deep-linked to a section hash or already scrolled down
    if (window.location.hash || window.scrollY > 40) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    setVisible(true);
    const start = performance.now();
    const duration = 680;
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease-out cubic so counter feels crisp and responsive
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        window.setTimeout(() => setVisible(false), 160);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#050505] text-white"
        >
          <div className="flex w-full max-w-xs flex-col items-center px-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-display text-3xl font-bold tracking-tight"
            >
              {PROFILE.brand}
            </motion.p>

            <div className="mt-6 h-[1px] w-full overflow-hidden bg-white/15">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-white transition-[width] duration-75"
              />
            </div>

            <div className="mt-3 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              <span>FIKOM UMI</span>
              <span className="tabular-nums text-white">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
