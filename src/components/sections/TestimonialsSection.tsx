"use client";

import React from "react";
import { Star } from "lucide-react";
import { MaskedHeadline, RevealEyebrow } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { TESTIMONIALS } from "@/data/portfolio";

export default function TestimonialsSection() {
  const { lang } = useLanguage();
  if (TESTIMONIALS.length === 0) return null;
  const track = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12">
          <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {lang === "id" ? "TESTIMONI" : "TESTIMONIALS"}
          </RevealEyebrow>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            <MaskedHeadline
              lines={[lang === "id" ? "Kata mereka." : "What clients say."]}
            />
          </h2>
        </div>
      </div>

      <div className="marquee-pause-group group/track relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-[var(--fade-edge)] to-transparent md:w-36"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-[var(--fade-edge)] to-transparent md:w-36"
        />

        <div className="animate-marquee-slow items-stretch gap-5 px-4">
          {track.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 opacity-65 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] hover:opacity-100 md:w-[370px]"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{item.author}</p>
                    <p className="text-xs text-[var(--text-muted)]">{item.role[lang]}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{item.quote[lang]}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1 border-t border-[var(--border-hairline)] pt-4">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[var(--text-primary)] text-[var(--text-primary)]" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
