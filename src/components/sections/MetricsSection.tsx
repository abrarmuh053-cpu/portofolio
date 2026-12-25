"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  MaskedHeadline,
  OdometerText,
  RevealEyebrow,
  RevealText,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useGithubStats } from "@/hooks/useGithubStats";
import {
  CERTIFICATES,
  METRICS_COPY,
  PROFILE,
  PROJECTS,
} from "@/data/portfolio";

export default function MetricsSection() {
  const { lang } = useLanguage();
  const github = useGithubStats();

  const kpis = [
    {
      value: github ? String(github.publicRepos) : "—",
      label: { id: "Repo Publik GitHub", en: "Public GitHub Repos" },
    },
    {
      value: github ? String(github.total) : "—",
      label: { id: "Kontribusi (1 Thn)", en: "Contributions (1y)" },
    },
    {
      value: String(PROJECTS.length),
      label: { id: "Karya Terdokumentasi", en: "Documented Works" },
    },
    {
      value: String(CERTIFICATES.length),
      label: { id: "Sertifikat Resmi", en: "Verified Certificates" },
    },
  ];

  const liveStats = [
    {
      label: { id: "Kontribusi 1 Thn", en: "1y Contributions" },
      value: github ? String(github.total) : "—",
    },
    {
      label: { id: "Streak Terpanjang", en: "Longest Streak" },
      value: github
        ? `${github.longestStreak} ${lang === "id" ? "hr" : "d"}`
        : "—",
    },
    {
      label: { id: "Streak Saat Ini", en: "Current Streak" },
      value: github
        ? `${github.currentStreak} ${lang === "id" ? "hr" : "d"}`
        : "—",
    },
    {
      label: { id: "Pengikut", en: "Followers" },
      value: github ? String(github.followers) : "—",
    },
  ];

  return (
    <section
      id="metrics"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12">
          <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            05 / {METRICS_COPY.eyebrow[lang]}
          </RevealEyebrow>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            <MaskedHeadline lines={[METRICS_COPY.headline[lang]]} />
          </h2>
          <RevealText className="mt-3 max-w-2xl text-sm text-[var(--text-muted)]">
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
                    <OdometerText value={kpi.value} />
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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {lang === "id"
                    ? `AKTIVITAS GITHUB LIVE (@${PROFILE.githubUsername})`
                    : `LIVE GITHUB ACTIVITY (@${PROFILE.githubUsername})`}
                </span>
                <a
                  href={github?.profileUrl || `https://github.com/${PROFILE.githubUsername}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      github
                        ? "animate-pulse bg-[var(--text-primary)]"
                        : "bg-[var(--text-muted)]"
                    }`}
                  />
                  {github ? "LIVE" : lang === "id" ? "MEMUAT" : "LOADING"}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {liveStats.map((item) => (
                  <div key={item.label.en}>
                    <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
                      <OdometerText value={item.value} />
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.label[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs text-[var(--text-muted)]">
                {lang === "id"
                  ? "Sinkron otomatis dari GitHub API & kalender kontribusi publik."
                  : "Synced automatically from the GitHub API & public contribution calendar."}
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)] lg:col-span-5">
            <div className="relative z-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {METRICS_COPY.academicCard.label[lang]}
              </p>
              <div className="mt-5 divide-y divide-[var(--border-hairline)]">
                {METRICS_COPY.academicCard.rows.map((r) => (
                  <div
                    key={r.label.en}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="text-sm text-[var(--text-muted)]">
                      {r.label[lang]}
                    </span>
                    <span className="text-right font-mono text-sm font-semibold text-[var(--text-primary)]">
                      {typeof r.value === "string" ? r.value : r.value[lang]}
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
