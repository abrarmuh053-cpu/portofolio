"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import ParticlePortrait from "@/components/hero/ParticlePortrait";
import { TechIcon } from "@/components/ui/BrandIcons";
import { Magnetic, OdometerText } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useGithubStats } from "@/hooks/useGithubStats";
import {
  CERTIFICATES,
  HERO_COPY,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from "@/data/portfolio";

const AmbientStars = dynamic(() => import("@/components/canvas/AmbientStars"), {
  ssr: false,
});

export default function HeroSection() {
  const { lang } = useLanguage();
  const github = useGithubStats();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Exact 0 offset at scrollY = 0; subtle depth parallax as user scrolls out
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const centerY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.16], [0.75, 0]);

  const marqueeItems = [...TECH_STACK, ...TECH_STACK];
  const miniStats = [
    {
      value: github ? String(github.publicRepos) : "—",
      label: { id: "Repo GitHub", en: "GitHub Repos" },
    },
    {
      value: String(PROJECTS.length),
      label: { id: "Karya Pilihan", en: "Featured Works" },
    },
    {
      value: String(CERTIFICATES.length),
      label: { id: "Sertifikat", en: "Certificates" },
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--bg-page)] pt-20 transition-colors duration-300"
    >
      <AmbientStars />
      <div aria-hidden className="architectural-grid absolute inset-0 z-0 opacity-85" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--hero-halo)_0%,transparent_62%)]"
      />

      {/* Precision Corner Crosshairs (+) */}
      <div aria-hidden className="pointer-events-none absolute inset-x-8 top-24 bottom-24 z-10 mx-auto hidden max-w-7xl lg:block">
        <span className="absolute left-0 top-0 font-mono text-xs text-[var(--text-dim)] opacity-60">+</span>
        <span className="absolute right-0 top-0 font-mono text-xs text-[var(--text-dim)] opacity-60">+</span>
        <span className="absolute bottom-0 left-0 font-mono text-xs text-[var(--text-dim)] opacity-60">+</span>
        <span className="absolute bottom-0 right-0 font-mono text-xs text-[var(--text-dim)] opacity-60">+</span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-5 py-8 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-4">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ y: leftY, opacity: contentOpacity }}
          transition={{ duration: 0.72, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex min-w-0 max-w-full flex-col items-center text-center lg:order-1 lg:col-span-3 lg:items-start lg:text-left"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--text-primary)]" />
            {HERO_COPY.status[lang]}
          </span>

          <p className="font-display text-2xl font-medium text-[var(--text-secondary)] md:text-3xl">
            {HERO_COPY.greeting[lang]}
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
            {PROFILE.fullName}
          </h1>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {PROFILE.role[lang]}
          </p>

          <div className="mt-8 flex max-w-full flex-wrap justify-center gap-5 border-t border-[var(--border-hairline)] pt-5 sm:gap-6 lg:justify-start">
            {miniStats.map((stat) => (
              <div key={stat.label.en}>
                <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                  <OdometerText value={stat.value} />
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {stat.label[lang]}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CENTER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ y: centerY }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6"
        >
          <ParticlePortrait />
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ y: rightY, opacity: contentOpacity }}
          transition={{ duration: 0.72, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 flex min-w-0 max-w-full flex-col items-center text-center lg:col-span-3 lg:items-start lg:text-left"
        >
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">
            <span className="block text-[var(--text-primary)]">{HERO_COPY.headlineTop[lang]}</span>
            <span className="text-outline mt-1 block">
              {HERO_COPY.headlineBottom[lang]}
            </span>
          </h2>

          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
            {HERO_COPY.description[lang]}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
            {HERO_COPY.pills[lang].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <Magnetic>
              <a
                href="#work"
                className="btn-shine group inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--btn-text)] transition duration-300 hover:bg-[var(--btn-hover)]"
              >
                {HERO_COPY.ctaPrimary[lang]}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a
              href={PROFILE.cvUrl}
              download="CV-Muh-Maulana-Abrar.pdf"
              data-cursor-label={lang === "id" ? "UNDUH CV" : "GET CV"}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
            >
              <FileDown className="h-4 w-4" />
              {lang === "id" ? "Unduh CV" : "Resume"}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator (auto-fades on scroll) */}
      <motion.div
        aria-hidden
        style={{ opacity: cueOpacity }}
        className="pointer-events-none relative z-10 hidden flex-col items-center gap-2 lg:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--text-muted)]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-6 w-[1px] bg-gradient-to-b from-[var(--text-primary)] to-transparent"
        />
      </motion.div>

      {/* Bottom Infinite Monochrome Tech Marquee */}
      <div className="marquee-pause-group relative z-10 mt-6 border-y border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] py-4 backdrop-blur-sm transition-colors duration-300">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--fade-edge)] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--fade-edge)] to-transparent"
        />
        <div className="animate-marquee items-center gap-10">
          {marqueeItems.map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
            >
              <span className="inline-flex items-center gap-2">
                <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 opacity-80" />
                {tech}
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
