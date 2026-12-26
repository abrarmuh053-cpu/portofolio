"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileDown,
  FileText,
  Maximize2,
  Moon,
  Rotate3D,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollToTopRing from "@/components/ui/ScrollToTopRing";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { useSound } from "@/context/SoundContext";
import { useTheme } from "@/context/ThemeContext";
import {
  PROFILE,
  type ProjectItem,
  type ProjectSlide,
} from "@/data/portfolio";

const Project3DStage = dynamic(
  () => import("@/components/canvas/Project3DStage"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-surface)] font-mono text-xs text-[var(--text-muted)]">
        Loading 3D stage...
      </div>
    ),
  }
);

export default function ProjectDetailView({
  project,
  nextProject,
}: {
  project: ProjectItem;
  nextProject: ProjectItem | null;
}) {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { enabled: soundOn, toggleSound } = useSound();

  const slides = useMemo<ProjectSlide[]>(() => {
    if (project.gallery && project.gallery.length > 0) return project.gallery;
    if (project.imageUrl) {
      return [{ url: project.imageUrl, caption: { id: project.title, en: project.title } }];
    }
    return [];
  }, [project]);

  const [visualMode, setVisualMode] = useState<"preview" | "3d">(
    slides.length > 0 ? "preview" : "3d"
  );
  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxOpen) setLightboxOpen(false);
      if (visualMode === "preview" && slides.length > 1) {
        if (e.key === "ArrowRight") setSlideIdx((p) => (p + 1) % slides.length);
        if (e.key === "ArrowLeft") setSlideIdx((p) => (p - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, visualMode, slides.length]);

  const currentSlide = slides[slideIdx] ?? null;
  const hasMultipleSlides = slides.length > 1;

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-300">
      <div aria-hidden className="studio-grain" />
      <CustomCursor />

      {/* Minimal Case Study Header */}
      <header className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {lang === "id" ? "Kembali" : "Back"}
            </Link>
            <Link
              href="/"
              className="hidden font-display text-base font-bold tracking-tight text-[var(--text-primary)] sm:inline"
            >
              {PROFILE.brand}
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? "Matikan efek suara" : "Aktifkan efek suara"}
              title={soundOn ? "Audio ON" : "Audio OFF"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <div className="flex items-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] p-0.5 font-mono text-[10px]">
              {(["id", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-2.5 py-1 uppercase transition ${
                    lang === code
                      ? "bg-[var(--btn-bg)] font-semibold text-[var(--btn-text)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <a
              href={PROFILE.cvUrl}
              download="CV-Muh-Maulana-Abrar.pdf"
              className="hidden items-center gap-1.5 rounded-full bg-[var(--btn-bg)] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--btn-text)] transition hover:bg-[var(--btn-hover)] sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" />
              CV
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {project.category[lang]} · {project.year}
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg">
            {project.subtitle[lang]}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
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
        </motion.div>

        {/* Interactive Gallery / 3D Stage */}
        <section className="mt-14">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] p-1">
              {(["preview", "3d"] as const).map((mode) => {
                const active = visualMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setVisualMode(mode)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
                      active
                        ? "bg-[var(--btn-bg)] font-semibold text-[var(--btn-text)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {mode === "preview"
                      ? `${lang === "id" ? "Galeri" : "Gallery"} (${slides.length})`
                      : "3D Stage"}
                  </button>
                );
              })}
            </div>

            {visualMode === "preview" && currentSlide && (
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                {hasMultipleSlides && (
                  <span className="mr-2 text-[var(--text-primary)]">
                    0{slideIdx + 1}/0{slides.length}
                  </span>
                )}
                {currentSlide.caption[lang]}
              </p>
            )}
          </div>

          <div className="relative h-[340px] w-full overflow-hidden rounded-3xl border border-[var(--border-mid)] bg-[var(--bg-surface)] sm:h-[460px] md:h-[540px]">
            {visualMode === "preview" && currentSlide ? (
              <>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide.url}
                    src={currentSlide.url}
                    alt={currentSlide.caption[lang]}
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    onClick={() => setLightboxOpen(true)}
                    data-cursor-label={lang === "id" ? "PERBESAR" : "ZOOM"}
                    className="h-full w-full object-contain p-2 md:p-4"
                  />
                </AnimatePresence>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Fullscreen preview"
                  className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] text-[var(--text-secondary)] backdrop-blur transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
                {hasMultipleSlides && (
                  <>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((p) => (p - 1 + slides.length) % slides.length)}
                      aria-label="Previous slide"
                      className="absolute left-4 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] text-[var(--text-primary)] backdrop-blur transition hover:border-[var(--border-strong)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((p) => (p + 1) % slides.length)}
                      aria-label="Next slide"
                      className="absolute right-4 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] text-[var(--text-primary)] backdrop-blur transition hover:border-[var(--border-strong)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <Project3DStage variant={project.scene3dVariant} />
                <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-nav)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] backdrop-blur">
                  <Rotate3D className="h-3 w-3" />
                  {lang === "id" ? "Drag untuk memutar 3D" : "Drag to rotate 3D"}
                </div>
              </>
            )}
          </div>

          {visualMode === "preview" && hasMultipleSlides && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {slides.map((s, idx) => (
                <button
                  key={s.url}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`overflow-hidden rounded-xl border text-left transition ${
                    idx === slideIdx
                      ? "border-[var(--text-primary)] opacity-100"
                      : "border-[var(--border-hairline)] opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={s.url}
                    alt={s.caption[lang]}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Narrative Details */}
        <section className="section-divider mt-16 grid grid-cols-1 gap-8 pt-14 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              01 / {lang === "id" ? "TANTANGAN" : "CHALLENGE"}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.challenge[lang]}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              02 / {lang === "id" ? "SOLUSI" : "SOLUTION"}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.solution[lang]}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              03 / {lang === "id" ? "FITUR & PEMBELAJARAN" : "HIGHLIGHTS"}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              {project.highlights[lang].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next Project */}
        {nextProject && (
          <section className="section-divider mt-16 pt-14">
            <Link
              href={`/work/${nextProject.slug}`}
              data-cursor-label={lang === "id" ? "LIHAT" : "VIEW"}
              className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-surface)] p-7 transition hover:border-[var(--border-strong)] sm:flex-row sm:items-center md:p-9"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {lang === "id" ? "PROYEK BERIKUTNYA" : "NEXT PROJECT"}
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
                  {nextProject.title}
                </h2>
              </div>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-primary)] transition group-hover:bg-[var(--btn-bg)] group-hover:text-[var(--btn-text)]">
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </section>
        )}
      </main>

      <ScrollToTopRing />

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
    </div>
  );
}
