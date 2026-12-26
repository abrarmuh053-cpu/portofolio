"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectMockup from "@/components/ui/ProjectMockup";
import GithubReposPanel from "@/components/sections/GithubReposPanel";
import {
  MaskedHeadline,
  RevealEyebrow,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

type FilterKey = "all" | "web" | "desktop";

const FILTER_OPTIONS: Array<{ key: FilterKey; label: { id: string; en: string } }> = [
  { key: "all", label: { id: "Semua", en: "All" } },
  { key: "web", label: { id: "Web App", en: "Web App" } },
  { key: "desktop", label: { id: "Desktop & Java", en: "Desktop & Java" } },
];

function matchesFilter(project: ProjectItem, filter: FilterKey) {
  if (filter === "all") return true;
  if (filter === "desktop") return project.mockupType === "academic";
  return project.mockupType !== "academic";
}

function EditorialProjectRow({
  project,
  index,
  badgeLabel,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  badgeLabel: string;
  onSelect: () => void;
}) {
  const { lang } = useLanguage();
  const reverse = index % 2 === 1;
  const slideCount = project.gallery?.length ?? (project.imageUrl ? 1 : 0);
  const windowLabel = project.demoUrl
    ? project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.slug}.app`;

  return (
    <motion.div
      key={project.id}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard
        asButton
        tilt
        cursorLabel={lang === "id" ? "LIHAT" : "VIEW"}
        onClick={onSelect}
        className="border-beam-card group grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-surface)] transition hover:border-[var(--border-strong)] lg:grid-cols-12"
      >
        <div
          className={`relative z-10 flex flex-col overflow-hidden lg:col-span-7 ${
            reverse
              ? "lg:order-2 lg:border-l lg:border-[var(--border-hairline)]"
              : "lg:border-r lg:border-[var(--border-hairline)]"
          }`}
        >
          {/* Minimal Studio Window Chrome Bar */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex shrink-0 items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--border-mid)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--border-hairline)]" />
              </span>
              <span className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                {windowLabel}
              </span>
            </div>
            <span className="shrink-0 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-badge)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)]">
              {slideCount > 1 ? `${slideCount} Slide · 3D` : "Preview · 3D"}
            </span>
          </div>

          {project.imageUrl ? (
            <div className="relative h-64 w-full flex-1 overflow-hidden bg-[var(--bg-elevated)] lg:min-h-[320px]">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
          ) : (
            <div className="flex-1 transition-transform duration-500 group-hover:scale-[1.03] [&_>div]:h-64 [&_>div]:lg:h-full [&_>div]:border-b-0">
              <ProjectMockup type={project.mockupType} />
            </div>
          )}
        </div>

        <div
          className={`relative z-10 flex flex-col justify-between p-7 md:p-9 lg:col-span-5 ${
            reverse ? "lg:order-1" : ""
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
                {badgeLabel} · {project.year}
              </span>
              <ArrowUpRight className="h-5 w-5 text-[var(--text-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
            </div>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {project.category[lang]}
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold leading-tight tracking-tight text-[var(--text-primary)] md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.description[lang]}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export default function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>("all");

  const filtered = useMemo(
    () => PROJECTS.filter((p) => matchesFilter(p, filter)),
    [filter]
  );

  // When 2 or fewer projects match in "all", render balanced alternating showcase rows.
  // Once 3+ projects exist, render #1 as featured full-width and the rest in a 2-col grid.
  const useEditorialRows = filtered.length <= 2;
  const featured = !useEditorialRows && filter === "all" ? filtered[0] : null;
  const gridItems = featured ? filtered.slice(1) : filtered;

  return (
    <section
      id="work"
      className="relative bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {lang === "id" ? "01 / KARYA PILIHAN" : "01 / SELECTED WORK"}
            </RevealEyebrow>
            <h2 className="font-display mt-3 max-w-2xl text-4xl font-bold leading-[1.06] tracking-tight md:text-5xl">
              <MaskedHeadline
                lines={
                  lang === "id"
                    ? ["Dibangun & diluncurkan,", "bukan sekadar desain."]
                    : ["Built and shipped,", "not just designed."]
                }
                mutedLineIndex={1}
              />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] p-1">
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFilter(opt.key)}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    active
                      ? "font-semibold text-[var(--btn-text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--btn-bg)]"
                    />
                  )}
                  {opt.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Editorial Showcase (for 1-2 projects) */}
        <AnimatePresence mode="popLayout">
          {useEditorialRows ? (
            <motion.div layout className="space-y-6">
              {filtered.map((project, idx) => (
                <EditorialProjectRow
                  key={project.id}
                  project={project}
                  index={idx}
                  badgeLabel={
                    idx === 0
                      ? lang === "id"
                        ? "PROYEK 01"
                        : "PROJECT 01"
                      : lang === "id"
                        ? `PROYEK 0${idx + 1}`
                        : `PROJECT 0${idx + 1}`
                  }
                  onSelect={() => onSelectProject(project)}
                />
              ))}
            </motion.div>
          ) : (
            <>
              {featured && (
                <div className="mb-6">
                  <EditorialProjectRow
                    project={featured}
                    index={0}
                    badgeLabel={lang === "id" ? "PROYEK UTAMA" : "FEATURED"}
                    onSelect={() => onSelectProject(featured)}
                  />
                </div>
              )}

              <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {gridItems.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="flex"
                  >
                    <SpotlightCard
                      asButton
                      tilt
                      cursorLabel={lang === "id" ? "LIHAT" : "VIEW"}
                      onClick={() => onSelectProject(project)}
                      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                    >
                      <div className="relative z-10 overflow-hidden">
                        {project.imageUrl ? (
                          <div className="relative h-52 w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                            <img
                              src={project.imageUrl}
                              alt={project.title}
                              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                          </div>
                        ) : (
                          <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                            <ProjectMockup type={project.mockupType} />
                          </div>
                        )}
                      </div>

                      <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                              {project.category[lang]}
                            </span>
                            <span className="font-mono text-[10px] text-[var(--text-dim)]">
                              {project.year}
                            </span>
                          </div>

                          <h3 className="font-display mt-2.5 flex items-start justify-between gap-4 text-xl font-bold tracking-tight text-[var(--text-primary)] md:text-2xl">
                            <span>{project.title}</span>
                            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[var(--text-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                            {project.description[lang]}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-badge)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <GithubReposPanel />
      </div>
    </section>
  );
}
