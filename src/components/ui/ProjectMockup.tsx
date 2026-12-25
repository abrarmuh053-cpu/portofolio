"use client";

import React from "react";
import type { MockupType } from "@/data/portfolio";

/**
 * Neutral monochrome fallback preview used only when a project does not yet
 * specify a real screenshot (`imageUrl`).
 */
export default function ProjectMockup({ type }: { type: MockupType }) {
  const label =
    type === "academic"
      ? "DESKTOP / SYSTEM"
      : type === "cosmic"
        ? "INTERACTIVE 3D"
        : type === "notes"
          ? "UTILITY / TOOL"
          : type === "portal"
            ? "WEB PLATFORM"
            : "WEB APP";

  return (
    <div className="relative flex h-52 w-full items-center justify-center overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[var(--border-mid)] bg-[var(--bg-surface)] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-mid)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-hairline)]" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {label}
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="h-2.5 w-2/3 rounded-full bg-[var(--border-strong)]" />
          <div className="h-2 w-full rounded-full bg-[var(--border-mid)]" />
          <div className="h-2 w-5/6 rounded-full bg-[var(--border-hairline)]" />
        </div>

        <div className="flex items-center gap-2">
          <span className="h-5 w-16 rounded-full bg-[var(--border-mid)]" />
          <span className="h-5 w-12 rounded-full bg-[var(--border-hairline)]" />
        </div>
      </div>
    </div>
  );
}
