"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useGithubStats } from "@/hooks/useGithubStats";
import {
  CERTIFICATES,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from "@/data/portfolio";

interface LogEntry {
  id: number;
  kind: "cmd" | "out" | "err";
  lines: string[];
}

const QUICK_COMMANDS = ["whoami", "projects", "github", "skills", "certs", "cv", "contact"];

export default function InteractiveTerminal({
  open,
  onClose,
  onToggleOpen,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onToggleOpen: () => void;
  onNotify: (msg: string) => void;
}) {
  const { lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const github = useGithubStats();
  const router = useRouter();

  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const counterRef = useRef(1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        onToggleOpen();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onToggleOpen]);

  useEffect(() => {
    if (open) {
      if (logs.length === 0) {
        setLogs([
          {
            id: counterRef.current++,
            kind: "out",
            lines: [
              `abrar@fikom-umi:~$  ${lang === "id" ? "Selamat datang di terminal portofolio Muh. Maulana Abrar." : "Welcome to Muh. Maulana Abrar's portfolio terminal."}`,
              lang === "id"
                ? "Ketik 'help' untuk melihat daftar perintah, atau klik chip di bawah."
                : "Type 'help' for available commands, or tap any quick chip below.",
            ],
          },
        ]);
      }
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open, lang, logs.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const appendLog = (kind: LogEntry["kind"], lines: string[]) => {
    setLogs((prev) => [...prev, { id: counterRef.current++, kind, lines }]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistIdx(-1);
    setInput("");
    appendLog("cmd", [`abrar@fikom-umi:~$ ${trimmed}`]);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").toLowerCase();

    switch (cmd) {
      case "help":
        appendLog("out", [
          "Commands:",
          "  whoami           -> Profil singkat Muh. Maulana Abrar",
          "  projects         -> Daftar proyek nyata + slug studi kasus",
          "  open <slug>      -> Buka halaman penuh /work/<slug>",
          "  skills           -> Stack & teknologi yang digunakan",
          "  github           -> Statistik live GitHub (@abrarmuh053-cpu)",
          "  certs            -> Sertifikat resmi terverifikasi",
          "  cv               -> Unduh CV PDF (1 halaman ATS)",
          "  contact          -> Email, WhatsApp, LinkedIn & Instagram",
          "  theme            -> Ganti mode Gelap / Terang",
          "  lang             -> Ganti bahasa ID / EN",
          "  clear            -> Bersihkan layar terminal",
          "  exit             -> Tutup terminal",
        ]);
        break;

      case "whoami":
        appendLog("out", [
          `${PROFILE.displayName}`,
          `${PROFILE.role[lang]}`,
          `${PROFILE.location[lang]}`,
          lang === "id"
            ? "Fokus: Pengembangan Web Modern, Java Swing & MySQL, serta Antarmuka Interaktif."
            : "Focus: Modern Web Development, Java Swing & MySQL, and Interactive UI.",
        ]);
        break;

      case "projects":
        appendLog(
          "out",
          PROJECTS.flatMap((p, idx) => [
            `[${idx + 1}] ${p.title} (${p.year})`,
            `    slug: ${p.slug}  |  route: /work/${p.slug}`,
            `    stack: ${p.tags.join(", ")}`,
          ]).concat([
            lang === "id"
              ? "Tip: ketik 'open rewear-umi' atau 'open sistem-antrean-klinik'"
              : "Tip: type 'open rewear-umi' or 'open sistem-antrean-klinik'",
          ])
        );
        break;

      case "open": {
        const match = PROJECTS.find(
          (p) => p.slug.toLowerCase() === arg || p.id.toLowerCase() === arg
        );
        if (!match) {
          appendLog("err", [
            `Project '${arg || "(empty)"}' tidak ditemukan.`,
            `Slug tersedia: ${PROJECTS.map((p) => p.slug).join(", ")}`,
          ]);
          return;
        }
        appendLog("out", [`Membuka /work/${match.slug} ...`]);
        onClose();
        router.push(`/work/${match.slug}`);
        break;
      }

      case "skills":
        appendLog("out", [
          `Tech Stack (${TECH_STACK.length}):`,
          TECH_STACK.join("  ·  "),
        ]);
        break;

      case "github":
        if (!github) {
          appendLog("out", [
            `@${PROFILE.githubUsername} -> https://github.com/${PROFILE.githubUsername}`,
            lang === "id"
              ? "Data live sedang dimuat, coba lagi beberapa detik."
              : "Live stats are loading, try again in a few seconds.",
          ]);
        } else {
          const topRepos = (github.repos ?? []).slice(0, 3);
          appendLog("out", [
            `@${github.username} (LIVE)`,
            `  Public Repos   : ${github.publicRepos}`,
            `  Contributions  : ${github.total} (52w)`,
            `  Longest Streak : ${github.longestStreak} days`,
            `  Followers      : ${github.followers}`,
            ...(topRepos.length
              ? [
                  "  Latest Repos:",
                  ...topRepos.map(
                    (r) => `    - ${r.name}${r.language ? ` [${r.language}]` : ""}`
                  ),
                ]
              : []),
          ]);
        }
        break;

      case "certs":
        appendLog(
          "out",
          CERTIFICATES.flatMap((c) => [
            `* ${c.title[lang]}`,
            `  ${c.issuer} · ${c.date}`,
            `  ID: ${c.credentialId}`,
          ])
        );
        break;

      case "cv": {
        const a = document.createElement("a");
        a.href = PROFILE.cvUrl;
        a.download = "CV-Muh-Maulana-Abrar.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        onNotify(
          lang === "id" ? "Mengunduh CV (PDF)..." : "Downloading Resume (PDF)..."
        );
        appendLog("out", ["Mengunduh CV-Muh-Maulana-Abrar.pdf ..."]);
        break;
      }

      case "contact":
        appendLog(
          "out",
          PROFILE.socials.map((s) => `  ${s.label.padEnd(10)}: ${s.handle}`)
        );
        break;

      case "theme":
        toggleTheme();
        appendLog("out", [
          `Tema diubah ke: ${theme === "dark" ? "LIGHT" : "DARK"}`,
        ]);
        break;

      case "lang":
        toggleLang();
        appendLog("out", [
          `Bahasa diubah ke: ${lang === "id" ? "ENGLISH (EN)" : "INDONESIA (ID)"}`,
        ]);
        break;

      case "clear":
        setLogs([]);
        break;

      case "exit":
      case "close":
        onClose();
        break;

      default:
        appendLog("err", [
          `Perintah '${cmd}' tidak dikenal. Ketik 'help' untuk melihat daftar perintah.`,
        ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, histIdx + 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput("");
        return;
      }
      const next = histIdx - 1;
      setHistIdx(next);
      setInput(history[next]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[108] flex items-center justify-center bg-[var(--bg-modal-overlay)] p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[74vh] max-h-[540px] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border-mid)] bg-[#09090b] text-zinc-100 shadow-2xl"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0e0e12] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
                </div>
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-300">
                  <Terminal className="h-3.5 w-3.5" />
                  abrar@fikom-umi — bash
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="rounded-md border border-white/10 p-1 text-zinc-400 transition hover:border-white/30 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Output screen */}
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed"
            >
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className={
                    entry.kind === "cmd"
                      ? "font-semibold text-white"
                      : entry.kind === "err"
                        ? "text-zinc-400"
                        : "text-zinc-300"
                  }
                >
                  {entry.lines.map((line, i) => (
                    <div key={i} className="whitespace-pre-wrap break-words">
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Quick command chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] bg-[#0b0b0f] px-4 py-2.5">
              {QUICK_COMMANDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => runCommand(c)}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition hover:border-white/35 hover:bg-white hover:text-black"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Input prompt */}
            <div className="flex items-center gap-2 border-t border-white/10 bg-[#050507] px-4 py-3 font-mono text-xs">
              <span className="shrink-0 text-zinc-400">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoComplete="off"
                placeholder={lang === "id" ? "ketik perintah (mis. help)..." : "type a command (e.g. help)..."}
                className="w-full bg-transparent text-white placeholder-zinc-600 outline-none"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
