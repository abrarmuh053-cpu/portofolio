"use client";

import { useEffect, useState } from "react";
import type { ContributionDay } from "@/data/portfolio";

export interface GithubRepoItem {
  name: string;
  description: string;
  htmlUrl: string;
  homepage: string;
  language: string;
  stars: number;
  updatedAt: string;
}

export interface GithubLiveStats {
  ok: true;
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  total: number;
  longestStreak: number;
  currentStreak: number;
  days: ContributionDay[];
  repos?: GithubRepoItem[];
}

let cachedPromise: Promise<GithubLiveStats | null> | null = null;
let cachedValue: GithubLiveStats | null = null;

function fetchGithubOnce(): Promise<GithubLiveStats | null> {
  if (cachedValue) return Promise.resolve(cachedValue);
  if (!cachedPromise) {
    cachedPromise = fetch("/api/github")
      .then(async (res) => {
        if (!res.ok) return null;
        const json = (await res.json()) as Partial<GithubLiveStats> & { ok?: boolean };
        if (!json.ok || !Array.isArray(json.days) || json.days.length === 0) {
          return null;
        }
        cachedValue = json as GithubLiveStats;
        return cachedValue;
      })
      .catch(() => null);
  }
  return cachedPromise;
}

export function useGithubStats() {
  const [stats, setStats] = useState<GithubLiveStats | null>(cachedValue);

  useEffect(() => {
    let active = true;
    fetchGithubOnce().then((data) => {
      if (active && data) setStats(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return stats;
}
