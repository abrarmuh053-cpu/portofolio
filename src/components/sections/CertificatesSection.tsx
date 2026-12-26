"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, Maximize2, X } from "lucide-react";
import {
  MaskedHeadline,
  RevealEyebrow,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { CERTIFICATES, type CertificateItem } from "@/data/portfolio";

function CertificatePreview({
  cert,
  highlighted,
  tall = false,
}: {
  cert: CertificateItem;
  highlighted: boolean;
  tall?: boolean;
}) {
  if (cert.imageUrl) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] ${
          tall ? "aspect-[1.414/1] lg:border-b-0 lg:border-r" : "aspect-[1.414/1]"
        }`}
      >
        <img
          src={cert.imageUrl}
          alt={cert.title.id}
          className={`h-full w-full object-cover transition-all duration-500 ${
            highlighted
              ? "scale-[1.03] grayscale-0 contrast-[1.04]"
              : "grayscale-[35%] contrast-[0.98] group-hover:scale-[1.03] group-hover:grayscale-0"
          }`}
        />
        <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-white backdrop-blur">
          <Maximize2 className="h-3 w-3" />
          PDF
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-t-2xl border-b border-[var(--border-hairline)] p-4 transition-colors duration-300 ${
        highlighted
          ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
          : "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-widest opacity-70">
          {cert.issuer}
        </span>
        <Award className="h-4 w-4 opacity-80" />
      </div>
      <div
        className={`rounded-lg border p-2.5 transition-colors ${
          highlighted
            ? "border-current/15 bg-current/5"
            : "border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        }`}
      >
        <div className="h-1.5 w-16 rounded-full bg-current opacity-80" />
        <div className="mt-2 h-1 w-full rounded-full bg-current opacity-25" />
        <div className="mt-1.5 h-1 w-3/4 rounded-full bg-current opacity-15" />
      </div>
      <div className="flex items-center justify-between font-mono text-[9px] opacity-60">
        <span>{cert.category}</span>
        <span>{cert.credentialId}</span>
      </div>
    </div>
  );
}

export default function CertificatesSection() {
  const { lang } = useLanguage();
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const isSingle = CERTIFICATES.length === 1;
  const single = CERTIFICATES[0];

  return (
    <section className="section-divider bg-[var(--bg-page)] py-24 transition-colors duration-300 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12">
          <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            06 / {lang === "id" ? "SERTIFIKAT & PENCAPAIAN" : "CREDENTIALS"}
          </RevealEyebrow>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            <MaskedHeadline
              lines={[lang === "id" ? "Keahlian tervalidasi." : "Validated skills."]}
            />
          </h2>
        </div>

        {/* Empty state slot ready for future certificates */}
        {CERTIFICATES.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-mid)] bg-[var(--bg-surface-alt)] px-6 py-10 text-center text-sm text-[var(--text-muted)]">
            {lang === "id"
              ? "Sertifikat resmi akan ditambahkan di sini."
              : "Verified certificates will be added here."}
          </div>
        ) : isSingle && single ? (
          <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard
              tilt
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-surface)] transition hover:border-[var(--border-strong)] lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelected(single)}
                data-cursor="pointer"
                data-cursor-label={lang === "id" ? "PERBESAR" : "ZOOM"}
                className="relative z-10 text-left lg:col-span-6"
                aria-label="Perbesar sertifikat"
              >
                <CertificatePreview cert={single} highlighted={false} tall />
              </button>

              <div className="relative z-10 flex flex-col justify-between p-7 md:p-9 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      <Award className="h-3.5 w-3.5" />
                      {single.category}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {single.date}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {single.issuer}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold leading-tight text-[var(--text-primary)] md:text-3xl">
                    {single.title[lang]}
                  </h3>
                  {single.description && (
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {single.description[lang]}
                    </p>
                  )}

                  <div className="mt-5 inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-badge)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {single.credentialId}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelected(single)}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--btn-text)] transition hover:bg-[var(--btn-hover)]"
                  >
                    <Maximize2 className="h-4 w-4" />
                    {lang === "id" ? "Perbesar Sertifikat" : "View Certificate"}
                  </button>
                  {single.pdfUrl && (
                    <a
                      href={single.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      {lang === "id" ? "Buka PDF Asli" : "Open Original PDF"}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "id"
              ? "Sertifikat & pencapaian baru akan ditambahkan di sini seiring waktu."
              : "Additional certificates & credentials will be added here over time."}
          </p>
          </>
        ) : (
          <div
            onMouseLeave={() => setHoveredIdx(null)}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CERTIFICATES.map((cert, idx) => {
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onClick={() => setSelected(cert)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  data-cursor="pointer"
                  data-cursor-label={lang === "id" ? "PERBESAR" : "ZOOM"}
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-[var(--bg-surface)] text-left transition-all duration-300 ${
                    isActive
                      ? "-translate-y-1.5 scale-[1.02] border-[var(--border-strong)] shadow-xl"
                      : isDimmed
                        ? "border-[var(--border-hairline)] opacity-35 grayscale"
                        : "border-[var(--border-hairline)] opacity-90"
                  }`}
                >
                  <CertificatePreview cert={cert} highlighted={isActive} />
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <h3 className="font-display text-sm font-semibold leading-snug text-[var(--text-primary)]">
                      {cert.title[lang]}
                    </h3>
                    <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                      <span>{cert.issuer}</span>
                      <span>{cert.date}</span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* High-Res Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[var(--bg-modal-overlay)] p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-mid)] bg-[var(--bg-surface)] p-5 shadow-2xl md:p-7"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    {selected.issuer} · {selected.date}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)] md:text-2xl">
                    {selected.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate preview"
                  className="shrink-0 rounded-full border border-[var(--border-mid)] p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selected.imageUrl && (
                <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-page)]">
                  <img
                    src={selected.imageUrl}
                    alt={selected.title[lang]}
                    className="h-auto w-full object-contain"
                  />
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-badge)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)]">
                  {selected.credentialId}
                </p>
                {selected.pdfUrl && (
                  <a
                    href={selected.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--btn-text)] transition hover:bg-[var(--btn-hover)]"
                  >
                    {lang === "id" ? "Buka PDF Asli" : "Open Original PDF"}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
