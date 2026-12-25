"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MaskedHeadline,
  OdometerText,
  RevealEyebrow,
  RevealText,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useGithubStats } from "@/hooks/useGithubStats";
import { METRICS_COPY } from "@/data/portfolio";

export default function MetricsSection() {
  const { lang } = useLanguage();
  const github = useGithubStats();

  const kpis = METRICS_COPY.kpis.map((kpi, idx) => {
    if (idx === 0 && github) {
      return {
        ...kpi,
        value: github.total,
        suffix: "",
        label: { id: "Kontribusi GitHub (1 Thn)", en: "GitHub Contributions (1y)" },
      };
    }
    return kpi;
  });

  const reachRows = METRICS_COPY.reachCard.rows.map((r) => {
    if (r.label.en === "GitHub Repositories" && github) {
      return { ...r, value: String(github.publicRepos) };
    }
    return r;
  });

  return (
    <section
      id="metrics"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12">
          <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            06 / {METRICS_COPY.eyebrow[lang]}
          </RevealEyebrow>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            <MaskedHeadline lines={[METRICS_COPY.headline[lang]]} />
          </h2>
          <RevealText className="mt-3 max-w-xl text-sm text-[var(--text-muted)]">
            {METRICS_COPY.subtitle[lang]}
          </RevealText>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((kpi, idx) => (
            <motion.div
              key={kpi.label.en}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <SpotlightCard className="h-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)]">
                <div className="relative z-10">
                  <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                    <OdometerText
                      value={`${kpi.prefix ?? ""}${kpi.value}${kpi.suffix ?? ""}`}
                    />
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {kpi.label[lang]}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <SpotlightCard className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)] lg:col-span-7">
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {METRICS_COPY.hoursCard.label[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--text-primary)]" />
                  LIVE
                </span>
              </div>

              <div className="mt-8 flex items-baseline gap-3">
                <span className="font-display text-5xl font-bold tracking-tight text-[var(--text-primary)] md:text-6xl">
                  <OdometerText value={METRICS_COPY.hoursCard.value} />
                </span>
                <span className="font-mono text-sm uppercase text-[var(--text-muted)]">
                  {METRICS_COPY.hoursCard.unit[lang]}
                </span>
              </div>

              <p className="mt-4 text-xs text-[var(--text-muted)]">
                {METRICS_COPY.hoursCard.note[lang]}
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)] lg:col-span-5">
            <div className="relative z-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {METRICS_COPY.reachCard.label[lang]}
              </p>
              <div className="mt-6 divide-y divide-[var(--border-hairline)]">
                {reachRows.map((r) => (
                  <div
                    key={r.label.en}
                    className="flex items-center justify-between py-3.5"
                  >
                    <span className="text-sm text-[var(--text-muted)]">{r.label[lang]}</span>
                    <span className="font-mono text-base font-semibold text-[var(--text-primary)]">
                      <OdometerText value={r.value} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
