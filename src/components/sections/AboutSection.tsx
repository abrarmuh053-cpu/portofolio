"use client";

import React from "react";
import { motion } from "framer-motion";
import { TechIcon } from "@/components/ui/BrandIcons";
import {
  MaskedHeadline,
  OdometerText,
  RevealEyebrow,
  ScrollScrubParagraph,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useGithubStats } from "@/hooks/useGithubStats";
import { ABOUT_COPY, PROJECTS, TECH_STACK, TIMELINE } from "@/data/portfolio";

export default function AboutSection() {
  const { lang } = useLanguage();
  const github = useGithubStats();
  const row1 = [...TECH_STACK, ...TECH_STACK];
  const row2 = [...TECH_STACK].reverse().concat([...TECH_STACK].reverse());

  return (
    <section
      id="about"
      className="section-divider overflow-hidden bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              04 / {ABOUT_COPY.eyebrow[lang]}
            </RevealEyebrow>
            <h2 className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-tight md:text-5xl">
              <MaskedHeadline
                lines={
                  lang === "id"
                    ? ["Mahasiswa IT yang belajar", "lewat proyek nyata."]
                    : ["An IT student learning", "through real builds."]
                }
                mutedLineIndex={1}
              />
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-relaxed md:text-base">
              {lang === "id" ? (
                <>
                  <ScrollScrubParagraph
                    segments={[
                      { text: "Sebagai mahasiswa Teknik Informatika di FIKOM UMI Makassar, saya belajar langsung dengan membangun" },
                      { text: "aplikasi yang benar-benar dipakai", highlight: true },
                      { text: "— mulai dari marketplace kampus" },
                      { text: "ReWear UMI", highlight: true },
                      { text: "hingga sistem desktop" },
                      { text: "Java Swing & MySQL.", highlight: true },
                    ]}
                  />
                  <ScrollScrubParagraph
                    segments={[
                      { text: "Fokus saya sederhana: menulis" },
                      { text: "kode yang rapi,", highlight: true },
                      { text: "merancang antarmuka yang" },
                      { text: "jelas dan responsif,", highlight: true },
                      { text: "serta terus mengasah pemahaman software engineering di setiap proyek baru." },
                    ]}
                  />
                </>
              ) : (
                <>
                  <ScrollScrubParagraph
                    segments={[
                      { text: "As an Informatics student at FIKOM UMI Makassar, I learn by shipping" },
                      { text: "real, working software", highlight: true },
                      { text: "— from the campus marketplace" },
                      { text: "ReWear UMI", highlight: true },
                      { text: "to desktop systems built with" },
                      { text: "Java Swing & MySQL.", highlight: true },
                    ]}
                  />
                  <ScrollScrubParagraph
                    segments={[
                      { text: "My focus stays simple: write" },
                      { text: "clean code,", highlight: true },
                      { text: "design interfaces that feel" },
                      { text: "clear and responsive,", highlight: true },
                      { text: "and grow my engineering fundamentals with every new build." },
                    ]}
                  />
                </>
              )}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--border-hairline)] pt-7">
              <div>
                <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                  <OdometerText value={String(PROJECTS.length)} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === "id" ? "Karya Pilihan" : "Featured Works"}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                  <OdometerText value={github ? String(github.publicRepos) : "—"} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === "id" ? "Repo GitHub" : "GitHub Repos"}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                  <OdometerText value={String(TECH_STACK.length)} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === "id" ? "Teknologi" : "Tech Stack"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4 lg:col-span-6">
            {ABOUT_COPY.roles.map((role, idx) => (
              <motion.div
                key={role.title.en}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <SpotlightCard className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)]">
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                        {role.title[lang]}
                      </h3>
                      <span className="rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        {role.tag[lang]}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {role.detail[lang]}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Learning & Project Journey Timeline */}
      <div className="mx-auto mt-20 max-w-7xl px-6 md:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {lang === "id" ? "PERJALANAN BELAJAR" : "LEARNING JOURNEY"}
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
              {lang === "id" ? "Langkah demi langkah." : "Step by step."}
            </h3>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            2024 — 2026
          </span>
        </div>

        <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={item.period}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex"
            >
              <SpotlightCard className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--border-strong)]">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-3 right-3 select-none font-display text-6xl font-bold leading-none text-[var(--text-primary)] opacity-[0.04] transition-opacity duration-300 group-hover:opacity-[0.09]"
                >
                  0{idx + 1}
                </span>
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      <span className="h-2 w-2 rounded-full bg-[var(--text-primary)]" />
                      {item.period}
                    </span>
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-badge)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.tag[lang]}
                    </span>
                  </div>
                  <h4 className="font-display mt-4 text-base font-bold leading-snug text-[var(--text-primary)]">
                    {item.title[lang]}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.description[lang]}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2-Row Opposite-Direction Monochrome Tech Stack Marquee */}
      <div className="marquee-pause-group relative mt-20 space-y-3 border-y border-[var(--border-hairline)] py-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--fade-edge)] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--fade-edge)] to-transparent"
        />

        <div className="animate-marquee items-center gap-3">
          {row1.map((tech, idx) => (
            <span
              key={`r1-${tech}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 opacity-80" />
              {tech}
            </span>
          ))}
        </div>

        <div className="animate-marquee-reverse items-center gap-3">
          {row2.map((tech, idx) => (
            <span
              key={`r2-${tech}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-dim)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 opacity-75" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
