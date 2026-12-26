"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import {
  MaskedHeadline,
  RevealEyebrow,
  RevealText,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { FAQS, PROCESS_STEPS } from "@/data/portfolio";

export default function ProcessFaqSection() {
  const { lang } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="section-divider bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12">
          <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {lang === "id" ? "03 / ALUR KERJA" : "03 / PROCESS"}
          </RevealEyebrow>
          <h2 className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-tight md:text-5xl">
            <MaskedHeadline
              lines={
                lang === "id"
                  ? ["Dari pesan pertama", "hingga tayang."]
                  : ["From first message", "to live."]
              }
              mutedLineIndex={1}
            />
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="group relative h-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)]">
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[1px] origin-left scale-x-0 bg-[var(--text-primary)] opacity-70 transition-transform duration-500 group-hover:scale-x-100"
                />
                {/* Faint Ghost Index */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-4 right-3 select-none font-display text-7xl font-bold leading-none text-[var(--text-primary)] opacity-[0.04] transition-opacity duration-300 group-hover:opacity-[0.08]"
                >
                  {step.number}
                </span>
                <div className="relative z-10">
                  <span className="font-mono text-xs text-[var(--text-muted)] transition group-hover:text-[var(--text-primary)]">
                    {step.number}
                  </span>
                  <h3 className="font-display mt-6 text-2xl font-bold text-[var(--text-primary)]">
                    {step.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {step.description[lang]}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </RevealEyebrow>
            <h3 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              <MaskedHeadline
                lines={[lang === "id" ? "Pertanyaan umum." : "Common questions."]}
              />
            </h3>
            <RevealText className="mt-3 text-sm text-[var(--text-muted)]">
              {lang === "id"
                ? "Jawaban singkat mengenai latar belakang, teknologi utama, dan cara berkolaborasi."
                : "Quick answers on my background, core stack, and how to collaborate."}
            </RevealText>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-8">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className={`font-display text-base font-medium transition md:text-lg ${
                        isOpen
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {faq.question[lang]}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-[var(--btn-bg)] bg-[var(--btn-bg)] text-[var(--btn-text)]"
                          : "border-[var(--border-mid)] bg-transparent text-[var(--text-muted)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-12 text-sm leading-relaxed text-[var(--text-muted)]">
                          {faq.answer[lang]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
