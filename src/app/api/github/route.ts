import { NextResponse } from "next/server";
import type { ContributionDay } from "@/data/portfolio";

const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];
const MONTHS_EN = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

interface RawContribDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export async function GET() {
  const username = process.env.GITHUB_USERNAME?.trim() || "abrarmuh053-cpu";

  try {
    const [userRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: {
          "User-Agent": "muh-abrar-portfolio",
          Accept: "application/vnd.github+json",
        },
        cache: "no-store",
      }),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
        {
          headers: { "User-Agent": "muh-abrar-portfolio" },
          cache: "no-store",
        }
      ),
    ]);

    if (!userRes.ok || !contribRes.ok) {
      return NextResponse.json(
        { ok: false, error: "Gagal mengambil data GitHub saat ini." },
        { status: 502 }
      );
    }

    const userData = (await userRes.json()) as {
      login?: string;
      html_url?: string;
      public_repos?: number;
      followers?: number;
    };

    const contribData = (await contribRes.json()) as {
      total?: { lastYear?: number };
      contributions?: RawContribDay[];
    };

    const rawDays = Array.isArray(contribData.contributions)
      ? contribData.contributions.slice(-364)
      : [];

    let total = 0;
    let longestStreak = 0;
    let running = 0;

    const days: ContributionDay[] = rawDays.map((item) => {
      const count = typeof item.count === "number" ? item.count : 0;
      total += count;

      if (count > 0) {
        running++;
        if (running > longestStreak) longestStreak = running;
      } else {
        running = 0;
      }

      const [yyyy, mmStr, ddStr] = item.date.split("-");
      const mmIdx = Math.max(0, Math.min(11, Number(mmStr) - 1));
      const dd = Number(ddStr);

      const level: 0 | 1 | 2 | 3 | 4 =
        item.level === 0 ||
        item.level === 1 ||
        item.level === 2 ||
        item.level === 3 ||
        item.level === 4
          ? item.level
          : count === 0
            ? 0
            : count <= 2
              ? 1
              : count <= 4
                ? 2
                : count <= 6
                  ? 3
                  : 4;

      return {
        date: item.date,
        count,
        level,
        labelId: `${count} kontribusi pada ${dd} ${MONTHS_ID[mmIdx]} ${yyyy}`,
        labelEn: `${count} contribution${count === 1 ? "" : "s"} on ${MONTHS_EN[mmIdx]} ${dd}, ${yyyy}`,
      };
    });

    // Compute current streak ending at the most recent day with activity
    let currentStreak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) {
        currentStreak++;
      } else if (i === days.length - 1) {
        // Allow today to have 0 commits so active yesterday streak isn't zeroed prematurely
        continue;
      } else {
        break;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        username: userData.login || username,
        profileUrl: userData.html_url || `https://github.com/${username}`,
        publicRepos: typeof userData.public_repos === "number" ? userData.public_repos : 0,
        followers: typeof userData.followers === "number" ? userData.followers : 0,
        total,
        longestStreak,
        currentStreak,
        days,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Tidak dapat terhubung ke GitHub API." },
      { status: 502 }
    );
  }
}
