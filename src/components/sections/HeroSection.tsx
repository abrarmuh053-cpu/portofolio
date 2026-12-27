"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import ParticlePortrait from "@/components/hero/ParticlePortrait";
import { TechIcon } from "@/components/ui/BrandIcons";
import { Magnetic } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import {
  HERO_COPY,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from "@/data/portfolio";

const AmbientStars = dynamic(() => import("@/components/canvas/AmbientStars"), {
  ssr: false,
});

const LENS_TABS = [
  {
    id: "web",
    num: "01",
    label: { id: "Web App", en: "Web Apps" },
    headline: {
      id: ["Membangun web", "cepat & responsif."],
      en: ["Building fast,", "responsive web."],
    },
    desc: {
      id: "Merancang marketplace kampus dan aplikasi web modern dengan dukungan mode Gelap/Terang, alur jelas, dan deployment produksi di Vercel.",
      en: "Crafting campus marketplaces and modern web apps featuring dark/light themes, clean flows, and production Vercel deployments.",
    },
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    projectIdx: 0,
  },
  {
    id: "java",
    num: "02",
    label: { id: "Java & MySQL", en: "Java & MySQL" },
    headline: {
      id: ["Arsitektur OOP", "bersih & teruji."],
      en: ["Clean, tested", "OOP architecture."],
    },
    desc: {
      id: "Mengembangkan aplikasi desktop berbasis Java Swing & MySQL dengan pola MVC, prinsip PBO lengkap, perancangan UML, serta Black Box Testing.",
      en: "Developing Java Swing & MySQL desktop software with MVC patterns, full OOP principles, UML diagrams, and Black Box Testing.",
    },
    stack: ["Java", "Java Swing", "MySQL", "JDBC · MVC"],
    projectIdx: 1,
  },
  {
    id: "ui",
    num: "03",
    label: { id: "UI Interaktif", en: "Interactive UI" },
    headline: {
      id: ["Antarmuka halus", "dengan detail."],
      en: ["Fluid interfaces", "with craft."],
    },
    desc: {
      id: "Menggabungkan tipografi tajam, animasi Framer Motion, HTML5 Canvas partikel, dan adegan 3D Three.js yang tetap ringan di perangkat sehari-hari.",
      en: "Pairing sharp typography, Framer Motion choreography, particle Canvas physics, and lightweight Three.js 3D scenes.",
    },
    stack: ["Framer Motion", "Three.js", "Canvas API", "Figma"],
    projectIdx: 0,
  },
] as const;

export default function HeroSection() {
  const { lang } = useLanguage();
  const [tabIdx, setTabIdx] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Exact 0 offset at scrollY = 0; subtle depth parallax as user scrolls out
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.16], [0.75, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 110, damping: 20 });
  const py = useSpring(my, { stiffness: 110, damping: 20 });

  const current = LENS_TABS[tabIdx];
  const linkedProject = PROJECTS[current.projectIdx] ?? PROJECTS[0];
  const marqueeItems = [...TECH_STACK, ...TECH_STACK];

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 20);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 14);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--bg-page)] pt-20 transition-colors duration-300"
    >
      <AmbientStars />
      <div aria-hidden className="architectural-grid absolute inset-0 z-0 opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--hero-halo)_0%,transparent_62%)]"
      />

      {/* Precision Corner Crosshairs (+) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-24 bottom-24 z-10 mx-auto hidden max-w-7xl lg:block"
      >
        <span className="absolute left-0 top-0 font-mono text-xs text-[var(--text-dim)] opacity-60">+</span>
        <span className="absolute right-0 top-0 font-mono text-xs text-[var(--text-dim)] opacity-60">+</span>
        <span className="absolute bottom-0 left-0 font-mono text-xs text-[var(--text-dim)] opacity-60">+</span>
        <span className="absolute bottom-0 right-0 font-mono text-xs text-[var(--text-dim)] opacity-60">+</span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-6 py-8 md:px-10 lg:grid-cols-12 lg:gap-8">
        {/* LEFT: Interactive Discipline Switcher */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ y: leftY, opacity: contentOpacity }}
          transition={{ duration: 0.72, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 min-w-0 max-w-full lg:order-1 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--text-primary)]" />
              {PROFILE.displayName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              FIKOM UMI · Makassar
            </span>
          </div>

          {/* Clickable Interactive Focus Tabs */}
          <div
            role="tablist"
            aria-label={lang === "id" ? "Fokus bidang" : "Focus disciplines"}
            className="mt-7 inline-flex flex-wrap gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] p-1 backdrop-blur"
          >
            {LENS_TABS.map((t, i) => {
              const active = i === tabIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTabIdx(i)}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    active
                      ? "font-semibold text-[var(--btn-text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-lens-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--btn-bg)]"
                    />
                  )}
                  {t.num} · {t.label[lang]}
                </button>
              );
            })}
          </div>

          {/* Dynamic Animated Copy */}
          <div className="mt-6 min-h-[210px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight sm:text-5xl xl:text-6xl">
                  <span className="block text-[var(--text-primary)]">
                    {current.headline[lang][0]}
                  </span>
                  <span className="text-outline mt-1 block">
                    {current.headline[lang][1]}
                  </span>
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                  {current.desc[lang]}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Actions + Related Real Project Shortcut */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-6">
            <Magnetic>
              <a
                href="#work"
                className="btn-shine group inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--btn-text)] transition hover:bg-[var(--btn-hover)]"
              >
                {HERO_COPY.ctaPrimary[lang]}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
            {linkedProject && (
              <Link
                href={`/work/${linkedProject.slug}`}
                data-cursor-label={lang === "id" ? "LIHAT" : "VIEW"}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
              >
                {lang === "id" ? "Studi Kasus:" : "Case Study:"}{" "}
                <span className="text-[var(--text-primary)] underline underline-offset-4">
                  {linkedProject.title.split("—")[0].trim()}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </motion.div>

        {/* RIGHT: Unobstructed Full-Scale Floating Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ y: rightY }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6"
        >
          <motion.div style={{ x: px, y: py }} className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-6 rounded-full border border-[var(--border-hairline)]"
            />
            <ParticlePortrait />
          </motion.div>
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
