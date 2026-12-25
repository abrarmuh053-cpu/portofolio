"use client";

import React from "react";
import type { MockupType } from "@/data/portfolio";

export default function ProjectMockup({ type }: { type: MockupType }) {
  if (type === "transit") {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] bg-[#08080a] p-4">
        <div className="grid h-full grid-cols-12 gap-3 rounded-xl border border-white/10 bg-[#0d0d11] p-3">
          <div className="col-span-5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                  LIVE TRANSIT
                </span>
              </div>
              <p className="font-display text-sm font-semibold leading-tight text-white">
                Tracking Armada
                <br />
                Real-Time
              </p>
              <div className="space-y-1.5 pt-1">
                {["Koridor 01 · 3 mnt", "Koridor 04 · 6 mnt", "Koridor 09 · 11 mnt"].map(
                  (r) => (
                    <div
                      key={r}
                      className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[9px] text-zinc-300"
                    >
                      {r}
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-white/80" />
              <span className="h-1.5 w-4 rounded-full bg-white/20" />
            </div>
          </div>
          <div className="relative col-span-7 overflow-hidden rounded-lg border border-white/10 bg-[#050507]">
            <svg
              viewBox="0 0 220 140"
              className="h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 35H220M0 70H220M0 105H220M45 0V140M110 0V140M175 0V140" stroke="rgba(255,255,255,0.06)" />
              <path d="M22 118C52 96 76 74 110 70C144 66 168 38 198 22" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
              <path d="M28 28C72 44 102 88 190 112" stroke="rgba(255,255,255,0.32)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="62" cy="88" r="4" fill="#ffffff" />
              <circle cx="110" cy="70" r="6" fill="#050505" stroke="#ffffff" strokeWidth="2" />
              <circle cx="164" cy="40" r="4" fill="#ffffff" />
              <circle cx="152" cy="98" r="3" fill="#a1a1aa" />
            </svg>
            <div className="absolute bottom-2 right-2 rounded bg-white px-2 py-0.5 font-mono text-[8px] font-semibold text-black">
              24 AKTIF
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "academic") {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] bg-[#e4e4e7] p-4">
        <div className="flex h-full flex-col justify-between rounded-xl border border-black/10 bg-white p-3.5 text-zinc-900 shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-widest text-zinc-400">
                EDUSPACE OS
              </p>
              <p className="font-display text-xs font-bold text-zinc-900">
                Ringkasan Semester 06
              </p>
            </div>
            <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 font-mono text-[8px] text-white">
              IPK 3.82
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Tugas Aktif", "05"],
              ["Selesai", "18"],
              ["SKS", "21"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-zinc-100 p-2">
                <p className="font-mono text-[8px] text-zinc-500">{k}</p>
                <p className="font-display text-base font-bold text-zinc-900">{v}</p>
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded bg-zinc-50 px-2 py-1 text-[9px] text-zinc-700">
              <span>Proyek Grafika Komputer 3D</span>
              <span className="font-mono text-[8px] font-semibold">85%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
              <div className="h-full w-[85%] rounded-full bg-zinc-900" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "cosmic") {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] bg-[#060608] p-4">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#050507]">
          <svg
            viewBox="0 0 360 170"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse cx="180" cy="86" rx="130" ry="36" transform="rotate(-14 180 86)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
            <ellipse cx="180" cy="86" rx="92" ry="26" transform="rotate(20 180 86)" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="4 4" />
            <polygon points="180,34 226,60 226,112 180,138 134,112 134,60" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />
            <polygon points="180,34 226,60 180,86 134,60" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
            <line x1="180" y1="86" x2="180" y2="138" stroke="rgba(255,255,255,0.4)" />
            <circle cx="88" cy="112" r="4" fill="#ffffff" />
            <circle cx="272" cy="54" r="3" fill="#a1a1aa" />
            <circle cx="62" cy="40" r="1.5" fill="#ffffff" />
            <circle cx="300" cy="128" r="1.5" fill="#ffffff" />
          </svg>
          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-zinc-300 backdrop-blur">
            WEBGL · 60 FPS
          </span>
        </div>
      </div>
    );
  }

  if (type === "notes") {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] bg-[#09090c] p-4">
        <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#0d0d12] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white/80" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                MARKDOWN · FLASHCARDS
              </span>
            </div>
            <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[8px] text-zinc-200">
              ⌘K
            </span>
          </div>
          <div className="space-y-2 py-2">
            <p className="font-display text-sm font-bold text-white">
              Algoritma &amp; Struktur Data
            </p>
            <div className="h-1.5 w-full rounded bg-white/15" />
            <div className="h-1.5 w-5/6 rounded bg-white/10" />
            <div className="h-1.5 w-2/3 rounded bg-white/10" />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] text-zinc-300">
            <span>24 Flashcards siap</span>
            <span className="text-white">Mulai Kuis →</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] bg-[#f4f4f5] p-4">
      <div className="grid h-full grid-cols-12 gap-2.5 rounded-xl border border-black/10 bg-white p-3 text-zinc-900">
        <div className="col-span-3 flex flex-col gap-1.5 rounded-lg bg-zinc-950 p-2 text-white">
          <div className="h-2 w-10 rounded bg-white/80" />
          <div className="mt-2 h-1.5 w-full rounded bg-white/25" />
          <div className="h-1.5 w-4/5 rounded bg-white/15" />
          <div className="h-1.5 w-full rounded bg-white/15" />
          <div className="mt-auto h-4 w-full rounded bg-white/10" />
        </div>
        <div className="col-span-9 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[8px] uppercase text-zinc-400">
                PORTAL ORGANISASI
              </p>
              <p className="font-display text-xs font-bold">Seminar IT Nasional</p>
            </div>
            <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[8px] text-white">
              RBAC
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-zinc-200 p-2">
              <p className="font-mono text-[8px] text-zinc-400">PESERTA</p>
              <p className="font-display text-sm font-bold">312</p>
            </div>
            <div className="rounded-md border border-zinc-200 p-2">
              <p className="font-mono text-[8px] text-zinc-400">CHECK-IN</p>
              <p className="font-display text-sm font-bold">94%</p>
            </div>
          </div>
          <div className="flex items-end gap-1.5 pt-1">
            {[40, 65, 52, 84, 70, 96, 60].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-zinc-900"
                style={{ height: `${Math.round(h * 0.28)}px`, opacity: 0.25 + i * 0.11 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
