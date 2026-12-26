"use client";

import React, { useMemo } from "react";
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

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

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

  // Real 12-month contribution aggregation directly from live GitHub API days
  const monthlyTrend = useMemo(() => {
    if (!github || github.days.length === 0) return [];
    const buckets = new Map<string, number>();
    for (const d of github.days) {
      const ym = d.date.slice(0, 7);
      buckets.set(ym, (buckets.get(ym) ?? 0) + d.count);
    }
    const sorted = Array.from(buckets.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-12);
    const maxVal = Math.max(1, ...sorted.map(([, v]) => v));
    return sorted.map(([ym, count]) => {
      const mIdx = Math.max(0, Math.min(11, Number(ym.split("-")[1]) - 1));
      return {
        ym,
        month: (lang === "id" ? MONTHS_ID : MONTHS_EN)[mIdx],
        count,
        pct: count === 0 ? 6 : Math.max(14, Math.round((count / maxVal) * 100)),
      };
    });
  }, [github, lang]);

  return (
    <section
      id="metrics"
      className="section-divider bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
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

              <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
                {liveStats.map((item) => (
                  <div key={item.label.en}>
                    <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
                      <OdometerText value={item.value} />
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.label[lang]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Real 12-Month Contribution Sparkline */}
              {monthlyTrend.length > 0 && (
                <div className="mt-7 border-t border-[var(--border-hairline)] pt-5">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    <span>{lang === "id" ? "Tren 12 Bulan Terakhir" : "12-Month Trend"}</span>
                    <span>{github?.total} total</span>
                  </div>
                  <div className="flex h-16 items-end gap-1.5">
                    {monthlyTrend.map((m, idx) => (
                      <div
                        key={m.ym}
                        title={`${m.month} ${m.ym.slice(0, 4)}: ${m.count}`}
                        className="group/bar flex h-full flex-1 flex-col items-center justify-end gap-1"
                      >
                        <motion.span
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.55,
                            delay: idx * 0.035,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ height: `${m.pct}%`, transformOrigin: "bottom" }}
                          className={`w-full rounded-t-[4px] transition-opacity ${
                            m.count > 0
                              ? "bg-[var(--text-primary)] opacity-75 group-hover/bar:opacity-100"
                              : "bg-[var(--border-mid)] opacity-50"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1.5">
                    {monthlyTrend.map((m) => (
                      <span
                        key={m.ym}
                        className="flex-1 text-center font-mono text-[8px] uppercase text-[var(--text-dim)]"
                      >
                        {m.month.slice(0, 1)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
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
