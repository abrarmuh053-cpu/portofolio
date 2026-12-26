"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  Copy,
  FileDown,
  Globe,
  Moon,
  Search,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSound } from "@/context/SoundContext";
import { useTheme } from "@/context/ThemeContext";
import {
  NAV_LINKS,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onToggleOpen,
  onOpenTerminal,
  onSelectProject,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onToggleOpen: () => void;
  onOpenTerminal?: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onNotify: (msg: string) => void;
}) {
  const { lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { enabled: soundOn, toggleSound } = useSound();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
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
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const navGroup = lang === "id" ? "Navigasi" : "Navigation";
    const projGroup = lang === "id" ? "Karya Pilihan" : "Featured Works";
    const actGroup = lang === "id" ? "Aksi Cepat" : "Quick Actions";

    const list: CommandItem[] = [
      {
        id: "nav-top",
        group: navGroup,
        label: lang === "id" ? "Beranda / Hero" : "Home / Hero",
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        action: () => {
          document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      ...NAV_LINKS.map((link) => ({
        id: `nav-${link.id}`,
        group: navGroup,
        label: link.label[lang],
        hint: link.href,
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        action: () => {
          document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      })),
      {
        id: "nav-contact",
        group: navGroup,
        label: lang === "id" ? "Kontak & Form" : "Contact & Form",
        hint: "#contact",
        icon: <ArrowRight className="h-3.5 w-3.5" />,
        action: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        group: projGroup,
        label: proj.title,
        hint: proj.year,
        icon: <Box className="h-3.5 w-3.5" />,
        action: () => {
          onSelectProject(proj);
          onClose();
        },
      })),
      ...(onOpenTerminal
        ? [
            {
              id: "act-terminal",
              group: actGroup,
              label: lang === "id" ? "Buka Terminal Interaktif" : "Open Interactive Terminal",
              hint: ">_",
              icon: <Terminal className="h-3.5 w-3.5" />,
              action: () => {
                onClose();
                onOpenTerminal();
              },
            },
          ]
        : []),
      {
        id: "act-sound",
        group: actGroup,
        label: soundOn
          ? lang === "id"
            ? "Matikan Efek Suara Mikro"
            : "Mute Tactile UI Audio"
          : lang === "id"
            ? "Aktifkan Efek Suara Mikro"
            : "Enable Tactile UI Audio",
        hint: soundOn ? "ON" : "OFF",
        icon: soundOn ? (
          <Volume2 className="h-3.5 w-3.5" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" />
        ),
        action: () => {
          toggleSound();
          onNotify(
            soundOn
              ? lang === "id"
                ? "Efek suara dimatikan"
                : "UI audio muted"
              : lang === "id"
                ? "Efek suara diaktifkan"
                : "UI audio enabled"
          );
          onClose();
        },
      },
      {
        id: "act-theme",
        group: actGroup,
        label:
          theme === "dark"
            ? lang === "id"
              ? "Ubah ke Mode Terang"
              : "Switch to Light Mode"
            : lang === "id"
              ? "Ubah ke Mode Gelap"
              : "Switch to Dark Mode",
        icon:
          theme === "dark" ? (
            <Sun className="h-3.5 w-3.5" />
          ) : (
            <Moon className="h-3.5 w-3.5" />
          ),
        action: () => {
          toggleTheme();
          onNotify(
            theme === "dark"
              ? lang === "id"
                ? "Mode Terang aktif"
                : "Light Mode enabled"
              : lang === "id"
                ? "Mode Gelap aktif"
                : "Dark Mode enabled"
          );
          onClose();
        },
      },
      {
        id: "act-lang",
        group: actGroup,
        label:
          lang === "id" ? "Switch Language to English" : "Ganti Bahasa ke Indonesia",
        hint: lang === "id" ? "EN" : "ID",
        icon: <Globe className="h-3.5 w-3.5" />,
        action: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: "act-email",
        group: actGroup,
        label: lang === "id" ? "Salin Alamat Email" : "Copy Email Address",
        hint: PROFILE.email,
        icon: <Copy className="h-3.5 w-3.5" />,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          onNotify(
            lang === "id"
              ? "Email disalin ke clipboard!"
              : "Email copied to clipboard!"
          );
          onClose();
        },
      },
      {
        id: "act-cv",
        group: actGroup,
        label: lang === "id" ? "Unduh CV (PDF)" : "Download Resume (PDF)",
        hint: "A4 PDF",
        icon: <FileDown className="h-3.5 w-3.5" />,
        action: () => {
          const a = document.createElement("a");
          a.href = PROFILE.cvUrl;
          a.download = "CV-Muh-Maulana-Abrar.pdf";
          document.body.appendChild(a);
          a.click();
          a.remove();
          onNotify(
            lang === "id" ? "Mengunduh CV (PDF)..." : "Downloading Resume (PDF)..."
          );
          onClose();
        },
      },
      {
        id: "act-share",
        group: actGroup,
        label: lang === "id" ? "Salin Link Portofolio" : "Copy Portfolio URL",
        icon: <Copy className="h-3.5 w-3.5" />,
        action: () => {
          const url = typeof window !== "undefined" ? window.location.origin : "";
          if (url) navigator.clipboard?.writeText(url).catch(() => {});
          onNotify(
            lang === "id"
              ? "Link portofolio disalin!"
              : "Portfolio link copied!"
          );
          onClose();
        },
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.hint && i.hint.toLowerCase().includes(q))
    );
  }, [lang, onClose, onNotify, onOpenTerminal, onSelectProject, query, soundOn, theme, toggleLang, toggleSound, toggleTheme]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        items.length ? (prev - 1 + items.length) % items.length : 0
      );
    } else if (e.key === "Enter" && items[activeIndex]) {
      e.preventDefault();
      items[activeIndex].action();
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
          className="fixed inset-0 z-[105] flex items-start justify-center bg-[var(--bg-modal-overlay)] px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKey}
                placeholder={
                  lang === "id"
                    ? "Cari bagian halaman, karya pilihan, atau aksi cepat..."
                    : "Jump to section, featured work, or quick action..."
                }
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md border border-[var(--border-hairline)] p-1 text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {items.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-[var(--text-muted)]">
                  {lang === "id" ? "Tidak ditemukan." : "No matching commands."}
                </p>
              ) : (
                items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const showGroup = idx === 0 || items[idx - 1].group !== item.group;
                  return (
                    <React.Fragment key={item.id}>
                      {showGroup && (
                        <p className="px-3 pb-1 pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          {item.group}
                        </p>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                          isActive
                            ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-badge)]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="shrink-0 opacity-80">{item.icon}</span>
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        {item.hint && (
                          <span
                            className={`shrink-0 font-mono text-[10px] ${
                              isActive ? "opacity-75" : "text-[var(--text-muted)]"
                            }`}
                          >
                            {item.hint}
                          </span>
                        )}
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <span>↑↓ {lang === "id" ? "navigasi" : "navigate"}</span>
              <span>↵ {lang === "id" ? "pilih" : "select"} · ESC {lang === "id" ? "tutup" : "close"}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
