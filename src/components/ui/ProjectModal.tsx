"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  Rotate3D,
  X,
} from "lucide-react";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem, ProjectSlide } from "@/data/portfolio";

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
  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const slides = useMemo<ProjectSlide[]>(() => {
    if (!project) return [];
    if (project.gallery && project.gallery.length > 0) return project.gallery;
    if (project.imageUrl) {
      return [
        {
          url: project.imageUrl,
          caption: { id: project.title, en: project.title },
        },
      ];
    }
    return [];
  }, [project]);

  useEffect(() => {
    setSlideIdx(0);
    setLightboxOpen(false);
    setVisualMode(project?.imageUrl || project?.gallery?.length ? "preview" : "3d");
  }, [project?.id, project?.imageUrl, project?.gallery?.length]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (visualMode === "preview" && slides.length > 1) {
        if (e.key === "ArrowRight") {
          setSlideIdx((prev) => (prev + 1) % slides.length);
        } else if (e.key === "ArrowLeft") {
          setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
        }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, lightboxOpen, visualMode, slides.length]);

  const currentSlide = slides[slideIdx] ?? null;
  const hasSlides = slides.length > 0;
  const hasMultipleSlides = slides.length > 1;

  const prevSlide = () => setSlideIdx((p) => (p - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIdx((p) => (p + 1) % slides.length);

  return (
    <>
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
                    {hasSlides && (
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
                              {mode === "preview"
                                ? hasMultipleSlides
                                  ? `${lang === "id" ? "Galeri" : "Gallery"} (${slides.length})`
                                  : "Preview"
                                : "3D"}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {hasSlides && visualMode === "preview" && currentSlide ? (
                      <div className="group relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-page)]">
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={currentSlide.url}
                            src={currentSlide.url}
                            alt={currentSlide.caption[lang]}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.01 }}
                            transition={{ duration: 0.22 }}
                            onClick={() => setLightboxOpen(true)}
                            data-cursor-label={lang === "id" ? "PERBESAR" : "ZOOM"}
                            className="h-full w-full object-contain"
                          />
                        </AnimatePresence>

                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          aria-label={lang === "id" ? "Perbesar gambar" : "Fullscreen image"}
                          className="absolute right-3 top-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] text-[var(--text-secondary)] backdrop-blur transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>

                        {hasMultipleSlides && (
                          <>
                            <button
                              type="button"
                              onClick={prevSlide}
                              aria-label={lang === "id" ? "Slide sebelumnya" : "Previous slide"}
                              className="absolute left-3 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] text-[var(--text-primary)] backdrop-blur transition hover:border-[var(--border-strong)]"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={nextSlide}
                              aria-label={lang === "id" ? "Slide berikutnya" : "Next slide"}
                              className="absolute right-3 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] text-[var(--text-primary)] backdrop-blur transition hover:border-[var(--border-strong)]"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </>
                        )}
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

                  {/* Caption & Slide Indicators */}
                  {hasSlides && visualMode === "preview" && currentSlide && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        {hasMultipleSlides && (
                          <span className="mr-2 text-[var(--text-primary)]">
                            0{slideIdx + 1}/0{slides.length}
                          </span>
                        )}
                        {currentSlide.caption[lang]}
                      </p>
                      {hasMultipleSlides && (
                        <div className="flex items-center gap-1.5">
                          {slides.map((s, idx) => (
                            <button
                              key={s.url}
                              type="button"
                              onClick={() => setSlideIdx(idx)}
                              aria-label={`Slide ${idx + 1}`}
                              className={`h-1.5 rounded-full transition-all ${
                                idx === slideIdx
                                  ? "w-5 bg-[var(--text-primary)]"
                                  : "w-1.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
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
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      {lang === "id" ? "Halaman Penuh" : "Full Case Study"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox for active gallery slide */}
      <AnimatePresence>
        {lightboxOpen && currentSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md md:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen preview"
              className="fixed right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-white/50"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={currentSlide.url}
              alt={currentSlide.caption[lang]}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-full rounded-2xl border border-white/15 object-contain shadow-2xl"
            />
            <p className="mt-4 text-center font-mono text-xs text-zinc-300">
              {currentSlide.caption[lang]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
