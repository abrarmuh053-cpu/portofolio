"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedHeadline, RevealEyebrow } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICES } from "@/data/portfolio";

export default function ServicesSection({
  onSelectTopic,
}: {
  onSelectTopic: (topic: string) => void;
}) {
  const { lang } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="section-divider bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10">
          <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {lang === "id" ? "02 / KOLABORASI" : "02 / COLLABORATION"}
          </RevealEyebrow>
          <h2 className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-tight md:text-5xl">
            <MaskedHeadline
              lines={
                lang === "id"
                  ? ["Bidang yang bisa kita", "kerjakan bersama."]
                  : ["Areas where we can", "work together."]
              }
              mutedLineIndex={1}
            />
          </h2>
        </div>

        <div
          onMouseLeave={() => setHoveredIdx(null)}
          className="card-depth overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        >
          <div className="hidden grid-cols-12 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] md:grid">
            <div className="col-span-4">{lang === "id" ? "BIDANG" : "AREA"}</div>
            <div className="col-span-5">{lang === "id" ? "CAKUPAN" : "SCOPE"}</div>
            <div className="col-span-3 text-right">{lang === "id" ? "STATUS" : "STATUS"}</div>
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {SERVICES.map((svc, idx) => (
              <motion.button
                key={svc.id}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onClick={() => {
                  onSelectTopic(svc.title[lang]);
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.045 }}
                data-cursor="pointer"
                className="group relative grid w-full grid-cols-1 items-center gap-4 px-5 py-6 text-left md:grid-cols-12 md:px-6"
              >
                {/* Sliding Row Highlight & Left Accent Bar */}
                {hoveredIdx === idx && (
                  <motion.span
                    layoutId="service-row-highlight"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="pointer-events-none absolute inset-0 bg-[var(--bg-surface-hover)]"
                  >
                    <span className="absolute inset-y-0 left-0 w-[2px] bg-[var(--text-primary)]" />
                  </motion.span>
                )}

                <div className="relative z-10 md:col-span-4">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-1">
                    {svc.title[lang]}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {svc.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-badge)] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 md:col-span-5">
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {svc.description[lang]}
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
                    {svc.status[lang]}
                  </span>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition group-hover:border-[var(--btn-bg)] group-hover:bg-[var(--btn-bg)] group-hover:text-[var(--btn-text)]">
                    {lang === "id" ? "Diskusi" : "Discuss"}
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
