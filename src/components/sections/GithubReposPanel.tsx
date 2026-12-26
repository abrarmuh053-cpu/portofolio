"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useGithubStats } from "@/hooks/useGithubStats";
import { PROFILE } from "@/data/portfolio";

const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];
const MONTHS_EN = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatRepoDate(iso: string, lang: "id" | "en") {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const m = lang === "id" ? MONTHS_ID[d.getUTCMonth()] : MONTHS_EN[d.getUTCMonth()];
  return `${m} ${d.getUTCFullYear()}`;
}

export default function GithubReposPanel() {
  const { lang } = useLanguage();
  const github = useGithubStats();
  const [selectedLang, setSelectedLang] = useState("ALL");
  const [expanded, setExpanded] = useState(false);

  const repos = github?.repos ?? [];

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
  }, [repos]);

  const filtered = useMemo(() => {
    if (selectedLang === "ALL") return repos;
    return repos.filter((r) => r.language === selectedLang);
  }, [repos, selectedLang]);

  const visible = expanded ? filtered : filtered.slice(0, 6);

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-dashed border-[var(--border-mid)] bg-[var(--bg-surface-alt)] p-6 md:p-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-mid)] bg-[var(--bg-badge)] text-[var(--text-secondary)]">
            <FolderGit2 className="h-4 w-4" />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              <span
                className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle ${
                  github
                    ? "animate-pulse bg-[var(--text-primary)]"
                    : "bg-[var(--text-muted)]"
                }`}
              />
              {lang === "id"
                ? `REPOSITORI GITHUB LIVE · @${PROFILE.githubUsername}`
                : `LIVE GITHUB REPOSITORIES · @${PROFILE.githubUsername}`}
            </p>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
              {lang === "id"
                ? "Tersinkron otomatis dari akun GitHub publik — proyek berikutnya akan tampil di sini."
                : "Auto-synced from your public GitHub account — upcoming builds appear here."}
            </p>
          </div>
        </div>

        <a
          href={github?.profileUrl || `https://github.com/${PROFILE.githubUsername}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-4 py-2 font-mono text-[11px] text-[var(--text-primary)] transition hover:border-[var(--border-strong)] sm:self-auto"
        >
          {github
            ? `${github.publicRepos} Repo`
            : lang === "id"
              ? "Buka GitHub"
              : "Open GitHub"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Dynamic Language Filter Pills */}
      {languages.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {["ALL", ...languages].map((code) => {
            const active = selectedLang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setSelectedLang(code)}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition ${
                  active
                    ? "border-[var(--btn-bg)] bg-[var(--btn-bg)] font-semibold text-[var(--btn-text)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-badge)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {code === "ALL" ? (lang === "id" ? "Semua" : "All") : code}
              </button>
            );
          })}
        </div>
      )}

      {/* Repository Grid */}
      {repos.length > 0 ? (
        <>
          <motion.div
            layout
            className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((repo) => (
                <motion.div
                  key={repo.name}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition hover:border-[var(--border-strong)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="truncate font-mono text-xs font-semibold text-[var(--text-primary)] transition group-hover:underline"
                        title={repo.name}
                      >
                        {repo.name}
                      </a>
                      {repo.stars > 0 && (
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                          <Star className="h-3 w-3" />
                          {repo.stars}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 line-clamp-2 min-h-[2rem] text-xs leading-relaxed text-[var(--text-muted)]">
                      {repo.description ||
                        (lang === "id"
                          ? "Repository publik di GitHub."
                          : "Public GitHub repository.")}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                    <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] text-[var(--text-muted)]">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
                          {repo.language}
                        </span>
                      )}
                      {repo.updatedAt && (
                        <span className="truncate opacity-75">
                          {formatRepoDate(repo.updatedAt, lang)}
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase">
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 text-[var(--text-primary)] transition hover:opacity-75"
                        >
                          Live
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
                      >
                        Repo
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length > 6 && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                {expanded
                  ? lang === "id"
                    ? "Tampilkan Ringkas"
                    : "Show Less"
                  : lang === "id"
                    ? `Lihat Semua (${filtered.length})`
                    : `Show All (${filtered.length})`}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {!github &&
            [0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              />
            ))}
        </div>
      )}
    </div>
  );
}
