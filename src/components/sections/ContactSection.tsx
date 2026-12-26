"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { SocialIcon } from "@/components/ui/BrandIcons";
import {
  Magnetic,
  MaskedHeadline,
  RevealEyebrow,
  RevealText,
} from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection({
  prefilledTopic,
  onNotify,
}: {
  prefilledTopic: string;
  onNotify: (msg: string) => void;
}) {
  const { lang } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState(false);

  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    if (prefilledTopic) setTopic(prefilledTopic);
  }, [prefilledTopic]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Makassar",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setLocalTime(`${fmt.format(new Date())} WITA`);
      } catch {
        setLocalTime("");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const buildFormattedMessage = () => {
    const lines = [
      `Halo ${PROFILE.displayName},`,
      name.trim() ? `Saya ${name.trim()}${email.trim() ? ` (${email.trim()})` : ""}.` : "",
      topic.trim() ? `Topik: ${topic.trim()}` : "",
      "",
      message.trim() || "Saya ingin berdiskusi tentang peluang kolaborasi.",
    ];
    return lines.filter((l, i) => l !== "" || i === 3).join("\n");
  };

  const buildMailtoHref = () => {
    const subject = topic.trim()
      ? `[Portofolio] ${topic.trim()}`
      : `[Portofolio] Pesan dari ${name.trim() || "Pengunjung"}`;
    const body = buildFormattedMessage();
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleOpenWhatsApp = () => {
    const digits = PROFILE.whatsappNumber.replace(/\D/g, "");
    const text = buildFormattedMessage();
    const url = digits
      ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    onNotify(
      lang === "id"
        ? "Membuka WhatsApp dengan pesan terisi..."
        : "Opening WhatsApp with your draft..."
    );
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    onNotify(
      lang === "id" ? "Email disalin ke clipboard!" : "Email copied to clipboard!"
    );
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    const url = typeof window !== "undefined" ? window.location.origin : "";
    if (url) navigator.clipboard?.writeText(url).catch(() => {});
    onNotify(
      lang === "id"
        ? "Link portofolio disalin!"
        : "Portfolio link copied!"
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    setErrorMsg(null);
    setNeedsSetup(false);
    setSent(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic: topic.trim(),
          message: message.trim(),
          botcheck,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setSent(true);
        onNotify(
          lang === "id"
            ? `Pesan terkirim ke ${PROFILE.email}!`
            : `Message sent to ${PROFILE.email}!`
        );
        setName("");
        setEmail("");
        setTopic("");
        setMessage("");
        setTimeout(() => setSent(false), 5500);
        return;
      }

      if (data.code === "NOT_CONFIGURED") {
        setNeedsSetup(true);
        setErrorMsg(
          lang === "id"
            ? "Pengiriman form langsung sedang dialihkan — gunakan WhatsApp atau tombol aplikasi email di bawah untuk langsung terhubung."
            : "Direct form submission is currently redirected — use WhatsApp or the email app button below to connect right away."
        );
        return;
      }

      setErrorMsg(
        data.error ||
          (lang === "id"
            ? "Gagal mengirim pesan. Coba lagi sebentar."
            : "Failed to send message. Please try again.")
      );
    } catch {
      setErrorMsg(
        lang === "id"
          ? "Koneksi gagal. Silakan coba lagi atau kirim via WhatsApp."
          : "Network error. Please retry or send via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="section-divider relative overflow-hidden bg-[var(--bg-page)] pb-12 pt-28 transition-colors duration-300 md:pt-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--hero-halo)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="text-center">
          <RevealEyebrow className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
            08 / {lang === "id" ? "KONTAK & KOLABORASI" : "GET IN TOUCH"}
          </RevealEyebrow>
          <h2 className="font-display mt-4 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            <MaskedHeadline
              lines={
                lang === "id"
                  ? ["Punya ide proyek?", "Ayo kita bangun."]
                  : ["Got a project?", "Let's build it."]
              }
              outlineLineIndex={1}
            />
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 md:col-span-5">
            <div className="space-y-4">
              <RevealText className="text-sm leading-relaxed text-[var(--text-muted)]">
                {lang === "id"
                  ? "Terbuka untuk peluang magang, proyek freelance web/3D, tim hackathon, atau diskusi santai seputar pengembangan perangkat lunak."
                  : "Open to internships, freelance web/3D builds, hackathon teams, or casual chats about modern software engineering."}
              </RevealText>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
                <span>{PROFILE.location[lang]}</span>
                {localTime && (
                  <>
                    <span className="opacity-40">·</span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums text-[var(--text-secondary)]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--text-primary)]" />
                      {localTime}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {PROFILE.socials.map((soc) => {
                if (soc.label === "Email") {
                  return (
                    <button
                      key={soc.label}
                      type="button"
                      onClick={handleCopyEmail}
                      data-cursor-label={lang === "id" ? "SALIN" : "COPY"}
                      className="group flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-left text-sm text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-badge)] text-[var(--text-secondary)] transition group-hover:border-[var(--border-strong)] group-hover:bg-[var(--btn-bg)] group-hover:text-[var(--btn-text)]">
                          <SocialIcon name={soc.label} className="h-4 w-4" />
                        </span>
                        <span className="font-medium">{soc.label}</span>
                      </span>
                      <span className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                        <span className="truncate max-w-[140px]">
                          {copied ? (lang === "id" ? "Tersalin!" : "Copied!") : soc.handle}
                        </span>
                        {copied ? (
                          <Check className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 shrink-0" />
                        )}
                      </span>
                    </button>
                  );
                }
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-badge)] text-[var(--text-secondary)] transition group-hover:border-[var(--border-strong)] group-hover:bg-[var(--btn-bg)] group-hover:text-[var(--btn-text)]">
                        <SocialIcon name={soc.label} className="h-4 w-4" />
                      </span>
                      <span className="font-medium">{soc.label}</span>
                    </span>
                    <span className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                      {soc.handle}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-surface)] p-6 md:col-span-7"
          >
            {/* Invisible honeypot against spam bots */}
            <input
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              value={botcheck}
              onChange={(e) => setBotcheck(e.target.value)}
              className="hidden"
              aria-hidden
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === "id" ? "Nama" : "Name"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "id" ? "Nama Anda" : "Your name"}
                  className="w-full rounded-xl border border-[var(--border-mid)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] outline-none transition focus:border-[var(--border-strong)]"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="anda@email.com"
                  className="w-full rounded-xl border border-[var(--border-mid)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] outline-none transition focus:border-[var(--border-strong)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "id" ? "Topik (Opsional)" : "Topic (Optional)"}
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Mis. Landing Page 3D / Magang / Kolaborasi"
                    : "e.g. 3D Landing Page / Internship / Collab"
                }
                className="w-full rounded-xl border border-[var(--border-mid)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] outline-none transition focus:border-[var(--border-strong)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "id" ? "Pesan" : "Message"}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Ceritakan ide proyek, jadwal, atau hal yang ingin didiskusikan..."
                    : "Tell me about your project, timeline, or idea..."
                }
                className="w-full resize-none rounded-xl border border-[var(--border-mid)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] outline-none transition focus:border-[var(--border-strong)]"
              />
            </div>

            {/* Inline status / fallback banner */}
            {errorMsg && (
              <div className="rounded-xl border border-[var(--border-mid)] bg-[var(--bg-badge)] p-3 text-xs text-[var(--text-secondary)]">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-primary)]" />
                  <span>{errorMsg}</span>
                </div>
                {needsSetup && (
                  <a
                    href={buildMailtoHref()}
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-page)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    <Mail className="h-3 w-3" />
                    {lang === "id"
                      ? `Buka Aplikasi Email → ${PROFILE.email}`
                      : `Open Email App → ${PROFILE.email}`}
                  </a>
                )}
              </div>
            )}

            {/* Primary Email Submit + Direct WhatsApp Action */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Magnetic strength={0.14} className="w-full">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-text)] transition hover:bg-[var(--btn-hover)] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {lang === "id" ? "Mengirim..." : "Sending..."}
                    </>
                  ) : sent ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      {lang === "id" ? "Terkirim!" : "Sent!"}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {lang === "id" ? "Kirim Email" : "Send Email"}
                    </>
                  )}
                </button>
              </Magnetic>

              <Magnetic strength={0.14} className="w-full">
                <button
                  type="button"
                  onClick={handleOpenWhatsApp}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <SocialIcon name="WhatsApp" className="h-4 w-4" />
                  {lang === "id" ? "Via WhatsApp" : "Via WhatsApp"}
                </button>
              </Magnetic>
            </div>
          </form>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-8 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            © 2026 {PROFILE.displayName} ·{" "}
            {lang === "id"
              ? "Teknik Informatika FIKOM UMI"
              : "Informatics, FIKOM UMI"}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={PROFILE.cvUrl}
              download="CV-Muh-Maulana-Abrar.pdf"
              data-cursor-label={lang === "id" ? "UNDUH CV" : "GET CV"}
              className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
            >
              <FileDown className="h-3.5 w-3.5" />
              {lang === "id" ? "Unduh CV" : "CV (PDF)"}
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              data-cursor-label={lang === "id" ? "SALIN" : "COPY"}
              className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
            >
              <Copy className="h-3.5 w-3.5" />
              {lang === "id" ? "Salin Link" : "Copy URL"}
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              {lang === "id" ? "Kembali ke atas" : "Back to top"}
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Giant Editorial Hollow Outline Wordmark */}
        <div
          aria-hidden
          className="pointer-events-none mt-10 select-none overflow-hidden text-center"
        >
          <p className="text-outline font-display text-[22vw] font-bold leading-[0.82] tracking-[-0.06em] opacity-35 sm:text-[18vw] lg:text-[210px]">
            {PROFILE.brand}
          </p>
        </div>
      </div>
    </footer>
  );
}
