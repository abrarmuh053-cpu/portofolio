"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  CountUpNumber,
  MaskedHeadline,
  RevealEyebrow,
} from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useGithubStats } from "@/hooks/useGithubStats";
import {
  EMPTY_CONTRIBUTIONS,
  PROFILE,
  type ContributionDay,
} from "@/data/portfolio";

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--heat-0)",
  1: "var(--heat-1)",
  2: "var(--heat-2)",
  3: "var(--heat-3)",
  4: "var(--heat-4)",
};

interface HoveredState {
  day: ContributionDay;
  x: number;
  y: number;
}

export default function ContributionSection() {
  const { lang } = useLanguage();
  const github = useGithubStats();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const gridWrapperRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.28 });
  const [hovered, setHovered] = useState<HoveredState | null>(null);

  const activeDays = github?.days ?? EMPTY_CONTRIBUTIONS;
  const activeTotal = github?.total ?? null;
  const activeStreak = github?.longestStreak ?? null;

  const insights = useMemo(() => {
    if (!github || github.days.length === 0) return null;
    const monthsId = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let peak = github.days[0];
    const monthTotals = new Map<string, number>();

    for (const d of github.days) {
      if (d.count > peak.count) peak = d;
      const ym = d.date.slice(0, 7);
      monthTotals.set(ym, (monthTotals.get(ym) ?? 0) + d.count);
    }

    let topYm = "";
    let topVal = 0;
    for (const [ym, val] of monthTotals.entries()) {
      if (val > topVal) {
        topVal = val;
        topYm = ym;
      }
    }

    const [py, pm, pd] = peak.date.split("-");
    const peakLabel =
      peak.count > 0
        ? `${Number(pd)} ${(lang === "id" ? monthsId : monthsEn)[Math.max(0, Math.min(11, Number(pm) - 1))]} ${py} (${peak.count})`
        : null;

    let topMonthLabel: string | null = null;
    if (topYm && topVal > 0) {
      const [ty, tm] = topYm.split("-");
      topMonthLabel = `${(lang === "id" ? monthsId : monthsEn)[Math.max(0, Math.min(11, Number(tm) - 1))]} ${ty} (${topVal})`;
    }

    return { peakLabel, topMonthLabel };
  }, [github, lang]);

  const weeks = useMemo(() => {
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < activeDays.length; i += 7) {
      cols.push(activeDays.slice(i, i + 7));
    }
    return cols;
  }, [activeDays]);

  const monthMarkers = useMemo(() => {
    if (!github) return [] as Array<{ col: number; label: string }>;
    const months = lang === "id"
      ? ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const markers: Array<{ col: number; label: string }> = [];
    let lastMonth = -1;
    weeks.forEach((week, wi) => {
      const first = week[0];
      if (!first || first.date.startsWith("empty-")) return;
      const m = Number(first.date.split("-")[1]) - 1;
      if (m >= 0 && m <= 11 && m !== lastMonth) {
        markers.push({ col: wi, label: months[m] });
        lastMonth = m;
      }
    });
    return markers;
  }, [github, weeks, lang]);

  const handleCellEnter = (
    day: ContributionDay,
    e: React.MouseEvent<HTMLButtonElement> | React.FocusEvent<HTMLButtonElement>
  ) => {
    const wrap = gridWrapperRef.current;
    if (!wrap) return;
    const wRect = wrap.getBoundingClientRect();
    const cRect = e.currentTarget.getBoundingClientRect();
    const rawX = cRect.left - wRect.left + cRect.width / 2;
    const clampedX = Math.max(96, Math.min(wRect.width - 96, rawX));
    const y = cRect.top - wRect.top;
    setHovered({ day, x: clampedX, y });
  };

  return (
    <section
      ref={sectionRef}
      className="section-divider bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              07 / {lang === "id" ? "KONSISTENSI GITHUB" : "GITHUB ACTIVITY"}
            </RevealEyebrow>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              <MaskedHeadline
                lines={[
                  lang === "id"
                    ? "Menulis kode, setiap minggu."
                    : "Shipping code, every week.",
                ]}
              />
            </h2>
          </div>

          <div className="flex items-end gap-8">
            <div>
              <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                {activeTotal !== null ? (
                  <CountUpNumber
                    target={activeTotal}
                    active={inView}
                    duration={1200}
                  />
                ) : (
                  "—"
                )}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "id" ? "Kontribusi (52 Minggu)" : "Contributions (52w)"}
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                {activeStreak !== null ? (
                  <CountUpNumber target={activeStreak} active={inView} duration={900} />
                ) : (
                  "—"
                )}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "id" ? "Streak Terpanjang (Hari)" : "Longest Streak (Days)"}
              </p>
            </div>
          </div>
        </div>

        <div
          ref={gridWrapperRef}
          onMouseLeave={() => setHovered(null)}
          className="relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-7"
        >
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: hovered.x,
                  y: hovered.y - 36,
                }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  x: { type: "spring", stiffness: 460, damping: 34 },
                  y: { type: "spring", stiffness: 460, damping: 34 },
                  opacity: { duration: 0.14 },
                }}
                style={{ left: 0, top: 0, translateX: "-50%" }}
                className="pointer-events-none absolute z-30 whitespace-nowrap rounded-full bg-[var(--btn-bg)] px-3.5 py-1 font-mono text-[11px] font-semibold text-[var(--btn-text)] shadow-lg"
              >
                {lang === "id" ? hovered.day.labelId : hovered.day.labelEn}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "id"
                  ? "Arahkan atau tap kotak aktivitas"
                  : "Hover or tap any activity cell"}
              </span>
              {insights?.peakLabel && (
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-badge)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                  {lang === "id" ? "Puncak:" : "Peak:"} {insights.peakLabel}
                </span>
              )}
              {insights?.topMonthLabel && (
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-badge)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                  {lang === "id" ? "Bulan teraktif:" : "Top month:"} {insights.topMonthLabel}
                </span>
              )}
            </div>
            <a
              href={github?.profileUrl || `https://github.com/${PROFILE.githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  github ? "animate-pulse bg-[var(--text-primary)]" : "bg-[var(--text-muted)]"
                }`}
              />
              {github ? "LIVE · " : ""}@{github?.username || PROFILE.githubUsername}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="w-max">
              {/* Aligned Month Labels Row */}
              {monthMarkers.length > 0 && (
                <div className="mb-2 flex gap-[5px] font-mono text-[9px] uppercase text-[var(--text-dim)]">
                  {weeks.map((_, wi) => {
                    const hit = monthMarkers.find((m) => m.col === wi);
                    return (
                      <div key={wi} className="relative h-3 w-3 shrink-0 md:w-3.5">
                        {hit && (
                          <span className="absolute left-0 top-0 whitespace-nowrap">
                            {hit.label}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex w-max gap-[5px]">
              {weeks.map((week, wi) => (
                <motion.div
                  key={`${github ? "live" : "init"}-${wi}`}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={
                    inView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.6 }
                  }
                  transition={{
                    duration: 0.3,
                    delay: wi * 0.014,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col gap-[5px]"
                >
                  {week.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={(e) => handleCellEnter(day, e)}
                      onFocus={(e) => handleCellEnter(day, e)}
                      onClick={(e) => handleCellEnter(day, e)}
                      aria-label={lang === "id" ? day.labelId : day.labelEn}
                      style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                      className="h-3 w-3 rounded-[3px] transition-transform duration-150 hover:z-20 hover:scale-150 hover:ring-1 hover:ring-[var(--text-primary)] md:h-3.5 md:w-3.5"
                    />
                  ))}
                </motion.div>
              ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2 font-mono text-[10px] text-[var(--text-muted)]">
            <span>{lang === "id" ? "Sedikit" : "Less"}</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                className="h-2.5 w-2.5 rounded-[2px]"
              />
            ))}
            <span>{lang === "id" ? "Banyak" : "More"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
