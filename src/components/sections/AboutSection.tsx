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
import { ABOUT_COPY, TECH_STACK } from "@/data/portfolio";

export default function AboutSection() {
  const { lang } = useLanguage();
  const row1 = [...TECH_STACK, ...TECH_STACK];
  const row2 = [...TECH_STACK].reverse().concat([...TECH_STACK].reverse());

  return (
    <section
      id="about"
      className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              05 / {ABOUT_COPY.eyebrow[lang]}
            </RevealEyebrow>
            <h2 className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-tight md:text-5xl">
              <MaskedHeadline
                lines={
                  lang === "id"
                    ? ["Mahasiswa IT yang juga", "membangun produk nyata."]
                    : ["An IT student who also", "builds real products."]
                }
                mutedLineIndex={1}
              />
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-relaxed md:text-base">
              {lang === "id" ? (
                <>
                  <ScrollScrubParagraph
                    segments={[
                      { text: "Berawal dari rasa penasaran bagaimana kode bisa berubah menjadi" },
                      { text: "visual yang hidup di layar,", highlight: true },
                      { text: "saya menghabiskan masa kuliah untuk belajar langsung lewat" },
                      { text: "proyek nyata", highlight: true },
                      { text: "— dari dashboard manajemen tugas hingga" },
                      { text: "eksperimen partikel 3D.", highlight: true },
                    ]}
                  />
                  <ScrollScrubParagraph
                    segments={[
                      { text: "Fokus saya sederhana: menulis" },
                      { text: "kode yang rapi,", highlight: true },
                      { text: "menjaga pengalaman pengguna tetap" },
                      { text: "cepat di perangkat apa pun,", highlight: true },
                      { text: "dan terus mengeksplorasi teknologi web modern setiap minggu." },
                    ]}
                  />
                </>
              ) : (
                <>
                  <ScrollScrubParagraph
                    segments={[
                      { text: "Starting from curiosity about how code turns into" },
                      { text: "living visuals on screen,", highlight: true },
                      { text: "I spend university years learning through" },
                      { text: "real builds", highlight: true },
                      { text: "— from student dashboards to" },
                      { text: "3D particle experiments.", highlight: true },
                    ]}
                  />
                  <ScrollScrubParagraph
                    segments={[
                      { text: "My focus stays simple: write" },
                      { text: "clean code,", highlight: true },
                      { text: "keep experiences" },
                      { text: "fast on every device,", highlight: true },
                      { text: "and ship a little better every week." },
                    ]}
                  />
                </>
              )}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--border-hairline)] pt-7">
              <div>
                <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                  <OdometerText value="12+" />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === "id" ? "Proyek" : "Projects"}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                  <OdometerText value="6" />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === "id" ? "Semester" : "Semesters"}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
                  <OdometerText value="14+" />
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
