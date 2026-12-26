"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Ultra-thin 2px scroll progress hairline pinned to the very top of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-[var(--text-primary)] opacity-85"
    />
  );
}

/**
 * Horizontal left-to-right wipe reveal + brief mono decode/scramble for section eyebrow tags.
 */
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_";

function extractText(node: React.ReactNode): string | null {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) {
    const parts: string[] = [];
    for (const child of node) {
      if (typeof child === "string" || typeof child === "number") {
        parts.push(String(child));
      } else {
        return null;
      }
    }
    return parts.join("");
  }
  return null;
}

export function RevealEyebrow({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0.3 });
  const rawText = extractText(children);
  const [decoded, setDecoded] = useState<string | null>(rawText);

  useEffect(() => {
    if (!rawText) {
      setDecoded(null);
      return;
    }
    if (!inView) {
      setDecoded(rawText);
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDecoded(rawText);
      return;
    }

    const total = rawText.length;
    const duration = 320;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const locked = Math.floor(progress * total);
      let next = "";
      for (let i = 0; i < total; i++) {
        const ch = rawText[i];
        if (i < locked || ch === " " || ch === "·" || ch === "-") {
          next += ch;
        } else {
          next += SCRAMBLE_CHARS[(Math.floor(now / 30) + i * 7) % SCRAMBLE_CHARS.length];
        }
      }
      setDecoded(progress >= 1 ? rawText : next);
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, rawText]);

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, x: -12, clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: false, amount: 0.3, margin: "0px 0px -70px 0px" }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {rawText !== null ? (decoded ?? rawText) : children}
    </motion.p>
  );
}

/**
 * Smooth vertical blur-to-sharp glide reveal for subtitles and supporting paragraphs.
 */
export function RevealText({
  children,
  className = "",
  delay = 0.14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.25, margin: "0px 0px -70px 0px" }}
      transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Cinematic word-by-word masked clip + blur-to-sharp headline reveal
 * matching the reference video as each section scrolls into view.
 */
export function MaskedHeadline({
  lines,
  className = "",
  mutedLineIndex = -1,
  outlineLineIndex = -1,
  delay = 0.04,
}: {
  lines: string[];
  className?: string;
  mutedLineIndex?: number;
  outlineLineIndex?: number;
  delay?: number;
}) {
  let wordCounter = 0;
  return (
    <span className={className}>
      {lines.map((line, li) => {
        const words = line.split(" ");
        const lineClass =
          li === outlineLineIndex
            ? "text-outline"
            : li === mutedLineIndex
              ? "text-[var(--text-muted)]"
              : "text-[var(--text-primary)]";
        return (
          <span key={li} className={`block ${lineClass}`}>
            {words.map((word, wi) => {
              const i = wordCounter++;
              return (
                <span
                  key={`${li}-${wi}`}
                  className="inline-block overflow-hidden align-top pb-[0.07em]"
                >
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: "112%", opacity: 0, filter: "blur(8px)" }}
                    whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: false, amount: 0.25, margin: "0px 0px -85px 0px" }}
                    transition={{
                      duration: 0.78,
                      delay: delay + i * 0.065,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                    {wi < words.length - 1 ? "\u00A0" : ""}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Individual word whose opacity scrubs smoothly from dim -> full bright as the user scrolls.
 */
function ScrubWord({
  word,
  progress,
  range,
  highlight,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={
        highlight
          ? "font-semibold text-[var(--text-primary)]"
          : "text-[var(--text-muted)]"
      }
    >
      {word}{" "}
    </motion.span>
  );
}

export interface ScrubSegment {
  text: string;
  highlight?: boolean;
}

/**
 * Scroll-scrubbed narrative paragraph where every word lights up sequentially
 * tied directly to the user's scroll position (matching video 00:21.5–00:23.0).
 */
export function ScrollScrubParagraph({
  segments,
  className = "",
}: {
  segments: ScrubSegment[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.45"],
  });

  const tokens: Array<{ word: string; highlight?: boolean }> = [];
  for (const seg of segments) {
    const words = seg.text.trim().split(/\s+/);
    for (const w of words) {
      if (w) tokens.push({ word: w, highlight: seg.highlight });
    }
  }

  return (
    <p ref={ref} className={className}>
      {tokens.map((tok, i) => {
        const start = i / tokens.length;
        const end = Math.min(1, start + 1.4 / tokens.length);
        return (
          <ScrubWord
            key={`${i}-${tok.word}`}
            word={tok.word}
            highlight={tok.highlight}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

/**
 * Interactive mouse-tracking radial spotlight card with optional subtle 3D tilt.
 */
export function SpotlightCard({
  children,
  className = "",
  tilt = false,
  onClick,
  asButton = false,
  cursorLabel,
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  onClick?: () => void;
  asButton?: boolean;
  cursorLabel?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [transform, setTransform] = useState(
    "perspective(900px) rotateX(0deg) rotateY(0deg)"
  );

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tilt) {
      const rx = (y / rect.height - 0.5) * -5;
      const ry = (x / rect.width - 0.5) * 5;
      setTransform(
        `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
      );
    }
  };

  const handleLeave = () => {
    if (tilt) setTransform("perspective(900px) rotateX(0deg) rotateY(0deg)");
  };

  if (asButton) {
    return (
      <button
        ref={(node) => {
          ref.current = node;
        }}
        type="button"
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor="pointer"
        data-cursor-label={cursorLabel}
        style={{
          transform: tilt ? transform : undefined,
          transition: tilt
            ? "transform 0.25s cubic-bezier(0.22,1,0.36,1), border-color 0.3s, background-color 0.3s"
            : undefined,
        }}
        className={`spotlight-surface card-depth text-left ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      ref={(node) => {
        ref.current = node;
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: tilt ? transform : undefined,
        transition: tilt
          ? "transform 0.25s cubic-bezier(0.22,1,0.36,1), border-color 0.3s"
          : undefined,
      }}
      className={`spotlight-surface card-depth ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Single vertical rolling digit wheel (0–9) mimicking mechanical odometer motion.
 */
function DigitReel({
  digit,
  active,
  delay,
}: {
  digit: number;
  active: boolean;
  delay: number;
}) {
  return (
    <span className="inline-block h-[1em] overflow-hidden align-top leading-[1em]">
      <motion.span
        className="flex flex-col leading-[1em]"
        initial={{ y: "0%" }}
        animate={{ y: active ? `-${digit * 10}%` : "0%" }}
        transition={{
          duration: 0.95,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="block h-[1em] leading-[1em]">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Rolling odometer readout that rolls every numeric digit vertically on viewport enter.
 */
export function OdometerText({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const chars = value.split("");
  let digitIdx = 0;

  return (
    <span ref={ref} className={`inline-flex items-baseline tabular-nums ${className}`}>
      {chars.map((ch, idx) => {
        if (/[0-9]/.test(ch)) {
          const d = Number(ch);
          const delay = digitIdx * 0.06;
          digitIdx++;
          return (
            <DigitReel
              key={`${idx}`}
              digit={d}
              active={mounted && inView}
              delay={delay}
            />
          );
        }
        return (
          <span key={`${idx}`} className="inline-block leading-[1em]">
            {ch}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Smooth fast count-up integer for synchronized hero/heatmap stats.
 */
export function CountUpNumber({
  target,
  active = true,
  duration = 1200,
  suffix = "",
  prefix = "",
}: {
  target: number;
  active?: boolean;
  duration?: number;
  suffix?: string;
  prefix?: string;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3.2);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, duration, target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/**
 * Subtle magnetic spring wrapper that gently pulls interactive CTAs toward the pointer.
 */
export function Magnetic({
  children,
  strength = 0.24,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({
      x: Math.max(-7, Math.min(7, dx)),
      y: Math.max(-6, Math.min(6, dy)),
    });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 320, damping: 22, mass: 0.35 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
