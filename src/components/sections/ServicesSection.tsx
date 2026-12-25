"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  const [currency, setCurrency] = useState<"IDR" | "USD">("IDR");

  return (
    <section
      id="services"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {lang === "id" ? "03 / LAYANAN & KOLABORASI" : "03 / SERVICES & COLLAB"}
            </RevealEyebrow>
            <h2 className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-tight md:text-5xl">
              <MaskedHeadline
                lines={
                  lang === "id"
                    ? ["Apa yang bisa kita", "bangun bersama."]
                    : ["What we can build", "together."]
                }
                mutedLineIndex={1}
              />
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {lang === "id" ? "Estimasi" : "Currency"}
            </span>
            <div className="relative inline-flex rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] p-0.5 font-mono text-[11px]">
              {(["IDR", "USD"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`relative z-10 rounded-full px-3.5 py-1 transition-colors ${
                    currency === code
                      ? "font-semibold text-[var(--btn-text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {currency === code && (
                    <motion.span
                      layoutId="currency-pill-active"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--btn-bg)]"
                    />
                  )}
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="hidden grid-cols-12 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] md:grid">
            <div className="col-span-4">{lang === "id" ? "LAYANAN" : "SERVICE"}</div>
            <div className="col-span-5">{lang === "id" ? "CAKUPAN" : "INCLUDED"}</div>
            <div className="col-span-3 text-right">
              {lang === "id" ? "ESTIMASI" : "ESTIMATE"} ({currency})
            </div>
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {SERVICES.map((svc, idx) => {
              const price = currency === "IDR" ? svc.priceIdr : svc.priceUsd;
              return (
                <motion.button
                  key={svc.id}
                  type="button"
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
                  className="group grid w-full grid-cols-1 items-center gap-4 px-5 py-6 text-left transition hover:bg-[var(--bg-surface-hover)] md:grid-cols-12 md:px-6"
                >
                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-1">
                      {svc.title[lang]}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {svc.delivery[lang]}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {svc.description[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                    <div className="relative h-6 overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={`${svc.id}-${currency}`}
                          initial={{ y: 18, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -18, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="block whitespace-nowrap font-mono text-sm font-semibold text-[var(--text-primary)]"
                        >
                          {price}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition group-hover:border-[var(--btn-bg)] group-hover:bg-[var(--btn-bg)] group-hover:text-[var(--btn-text)]">
                      {lang === "id" ? "Diskusi" : "Discuss"}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
