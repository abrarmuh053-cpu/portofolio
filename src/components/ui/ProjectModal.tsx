"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, Rotate3D, X } from "lucide-react";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/data/portfolio";

const Project3DStage = dynamic(
  () => import("@/components/canvas/Project3DStage"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-page)] font-mono text-xs text-[var(--text-muted)]">
        Loading 3D stage...
      </div>
    ),
  }
);

export default function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const [visualMode, setVisualMode] = useState<"preview" | "3d">("preview");

  useEffect(() => {
    setVisualMode(project?.imageUrl ? "preview" : "3d");
  }, [project?.id, project?.imageUrl]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--bg-modal-overlay)] p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[var(--border-mid)] bg-[var(--bg-surface)] p-6 shadow-2xl md:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {project.category[lang]} · {project.year}
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="relative h-72 w-full md:h-96">
                  {project.imageUrl && (
                    <div className="absolute left-3 top-3 z-20 flex items-center gap-1 rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] p-1 backdrop-blur">
                      {(["preview", "3d"] as const).map((mode) => {
                        const active = visualMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setVisualMode(mode)}
                            className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition ${
                              active
                                ? "bg-[var(--btn-bg)] font-semibold text-[var(--btn-text)]"
                                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {mode === "preview" ? "Preview" : "3D"}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {project.imageUrl && visualMode === "preview" ? (
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-page)]">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <>
                      <Project3DStage variant={project.scene3dVariant} />
                      <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] backdrop-blur">
                        <Rotate3D className="h-3 w-3" />
                        {lang === "id" ? "Drag untuk memutar 3D" : "Drag to rotate 3D"}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                <div className="space-y-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {lang === "id" ? "TANTANGAN" : "CHALLENGE"}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.challenge[lang]}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {lang === "id" ? "SOLUSI" : "SOLUTION"}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.solution[lang]}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {lang === "id" ? "FITUR & PEMBELAJARAN" : "HIGHLIGHTS"}
                    </p>
                    <ul className="mt-2 space-y-2">
                      {project.highlights[lang].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--btn-text)] transition hover:bg-[var(--btn-hover)]"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.reportUrl && (
                    <a
                      href={project.reportUrl}
                      download
                      className={
                        project.demoUrl
                          ? "inline-flex items-center gap-2 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                          : "inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--btn-text)] transition hover:bg-[var(--btn-hover)]"
                      }
                    >
                      <FileText className="h-4 w-4" />
                      {project.reportLabel?.[lang] ??
                        (lang === "id" ? "Unduh Laporan" : "Download Report")}
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      <SocialIcon name="GitHub" className="h-4 w-4" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
