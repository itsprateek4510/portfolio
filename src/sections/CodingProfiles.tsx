import type { ReactNode } from "react";
import { Code } from "lucide-react";
import Badge from "@/components/Badge";
import { CodeforcesIcon, LeetCodeIcon } from "@/components/SocialIcons";
import { personalInfo } from "@/data/siteData";

// ─────────────────────────────────────────────────────────────
// Live coding-profile stats (LeetCode + Codeforces), revalidated hourly.
// Renders only real API data; if a source can't be reached, that card
// falls back to a plain profile link — never placeholder numbers.
// ─────────────────────────────────────────────────────────────

const REVALIDATE_SECONDS = 3600;

function handleFrom(url: string): string {
  return url.replace(/\/+$/, "").split("/").pop() ?? "";
}

function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const leetcodeHandle = handleFrom(personalInfo.social.leetcode);
const codeforcesHandle = handleFrom(personalInfo.social.codeforces);

interface LeetCodeStats {
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  streak: number;
  totalActiveDays: number;
  ranking: number | null;
}

interface CodeforcesStats {
  rating: number | null;
  maxRating: number | null;
  rank: string | null;
  contestsAttended: number | null;
  problemsSolved: number | null;
}

const LEETCODE_QUERY = `
query userPublicProfile($username: String!) {
  matchedUser(username: $username) {
    profile { ranking }
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    userCalendar { streak totalActiveDays }
  }
  allQuestionsCount { difficulty count }
}`;

async function fetchLeetCode(): Promise<LeetCodeStats | null> {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username: leetcodeHandle },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const matchedUser = json?.data?.matchedUser;
    if (!matchedUser) return null;

    const solved: Record<string, number> = {};
    for (const row of matchedUser.submitStatsGlobal?.acSubmissionNum ?? []) {
      solved[row.difficulty] = row.count;
    }
    const totals: Record<string, number> = {};
    for (const row of json?.data?.allQuestionsCount ?? []) {
      totals[row.difficulty] = row.count;
    }

    return {
      totalSolved: solved.All ?? 0,
      totalQuestions: totals.All ?? 0,
      easySolved: solved.Easy ?? 0,
      easyTotal: totals.Easy ?? 0,
      mediumSolved: solved.Medium ?? 0,
      mediumTotal: totals.Medium ?? 0,
      hardSolved: solved.Hard ?? 0,
      hardTotal: totals.Hard ?? 0,
      streak: matchedUser.userCalendar?.streak ?? 0,
      totalActiveDays: matchedUser.userCalendar?.totalActiveDays ?? 0,
      ranking: matchedUser.profile?.ranking ?? null,
    };
  } catch {
    return null;
  }
}

async function fetchCodeforces(): Promise<CodeforcesStats | null> {
  const base = "https://codeforces.com/api";
  const handle = encodeURIComponent(codeforcesHandle);
  try {
    const [infoRes, ratingRes, statusRes] = await Promise.all([
      fetch(`${base}/user.info?handles=${handle}`, {
        next: { revalidate: REVALIDATE_SECONDS },
      }),
      fetch(`${base}/user.rating?handle=${handle}`, {
        next: { revalidate: REVALIDATE_SECONDS },
      }),
      fetch(`${base}/user.status?handle=${handle}&from=1&count=10000`, {
        next: { revalidate: REVALIDATE_SECONDS },
      }),
    ]);

    let rating: number | null = null;
    let maxRating: number | null = null;
    let rank: string | null = null;
    let contestsAttended: number | null = null;
    let problemsSolved: number | null = null;

    if (infoRes.ok) {
      const json = await infoRes.json();
      const user = json?.result?.[0];
      if (json?.status === "OK" && user) {
        rating = user.rating ?? null;
        maxRating = user.maxRating ?? null;
        rank = user.rank ?? null;
      }
    }
    if (ratingRes.ok) {
      const json = await ratingRes.json();
      if (json?.status === "OK" && Array.isArray(json.result)) {
        contestsAttended = json.result.length;
      }
    }
    if (statusRes.ok) {
      const json = await statusRes.json();
      if (json?.status === "OK" && Array.isArray(json.result)) {
        const solved = new Set<string>();
        for (const sub of json.result) {
          if (sub.verdict !== "OK") continue;
          const problem = sub.problem ?? {};
          solved.add(
            `${problem.contestId ?? ""}-${problem.problemsetName ?? ""}-${problem.index ?? ""}-${problem.name ?? ""}`,
          );
        }
        problemsSolved = solved.size;
      }
    }

    if (
      rating === null &&
      maxRating === null &&
      rank === null &&
      contestsAttended === null &&
      problemsSolved === null
    ) {
      return null;
    }
    return { rating, maxRating, rank, contestsAttended, problemsSolved };
  } catch {
    return null;
  }
}

function titleCase(value: string): string {
  return value
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function CardShell({
  title,
  source,
  handle,
  href,
  accent,
  children,
}: {
  title: string;
  source: string;
  handle: string;
  href: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative rounded-[24px] border border-border-subtle bg-surface-card/70 backdrop-blur-md p-5 sm:p-6 hover:border-border-hover hover:-translate-y-1 transition-all duration-500 overflow-hidden"
      aria-label={`${title} profile of ${handle}`}
    >
      {/* accent glow + grid, echoing the project cards */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(60% 60% at 50% 0%, ${hexToRgba(accent, 0.16)} 0%, transparent 70%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-[24px]"
        style={{
          background: `radial-gradient(120% 90% at 50% 0%, ${hexToRgba(accent, 0.07)} 0%, transparent 55%)`,
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="flex items-center justify-center w-9 h-9 rounded-xl border border-border-subtle bg-white/[0.04]"
              style={{ color: title === "LeetCode" ? "#ffa116" : "#1f8acb" }}
              aria-hidden="true"
            >
              {title === "LeetCode" ? (
                <LeetCodeIcon size={20} />
              ) : (
                <CodeforcesIcon size={20} />
              )}
            </span>
            <div>
              <h3 className="text-[15px] font-bold text-white tracking-tight leading-tight">
                {title}
              </h3>
              <p className="text-[12px] text-text-muted truncate max-w-[200px]">
                {source}
              </p>
            </div>
          </div>
          <span
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-text-secondary group-hover:text-white transition-colors shrink-0"
            style={{ color: accent }}
          >
            <span className="sr-only">View profile</span>
            <span aria-hidden="true">↗</span>
          </span>
        </div>
        {children}
      </div>
    </a>
  );
}

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.04] border border-border-subtle">
      <span className="text-[11px] uppercase tracking-wider text-text-muted">
        {label}
      </span>
      <span className="text-[13px] font-semibold text-white tabular-nums">
        {value}
      </span>
    </div>
  );
}

function DifficultyBar({
  label,
  solved,
  total,
  color,
}: {
  label: string;
  solved: number;
  total: number;
  color: string;
}) {
  const pct = total > 0 ? Math.min(100, (solved / total) * 100) : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-[12px] mb-1.5">
        <span className="font-medium" style={{ color }}>
          {label}
        </span>
        <span className="text-text-muted tabular-nums">
          <span className="text-text-secondary">{solved}</span>
          {total > 0 ? ` / ${total}` : ""}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}

function ProfileLinkFallback({
  title,
  source,
  href,
  accent,
}: {
  title: string;
  source: string;
  href: string;
  accent: string;
}) {
  return (
    <CardShell
      title={title}
      source={source}
      handle={handleFrom(href)}
      href={href}
      accent={accent}
    >
      <p className="mt-5 text-[13px] text-text-muted leading-relaxed">
        Live stats are unavailable right now — open the profile to see current
        progress.
      </p>
      <p
        className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold"
        style={{ color: accent }}
      >
        View profile <span aria-hidden="true">→</span>
      </p>
    </CardShell>
  );
}

function LeetCodeCard({ stats }: { stats: LeetCodeStats }) {
  const accent = "#ffa116";
  const chips = [
    { label: "Streak", value: `${stats.streak}d` },
    { label: "Active days", value: `${stats.totalActiveDays}` },
    ...(stats.ranking !== null
      ? [{ label: "Rank", value: `#${stats.ranking.toLocaleString("en-US")}` }]
      : []),
  ];

  return (
    <CardShell
      title="LeetCode"
      source={`leetcode.com/${leetcodeHandle}`}
      handle={leetcodeHandle}
      href={personalInfo.social.leetcode}
      accent={accent}
    >
      {/* Hero */}
      <div className="mt-5 flex items-end gap-2.5">
        <span className="text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums leading-none">
          {stats.totalSolved}
        </span>
        {stats.totalQuestions > 0 && (
          <span className="text-[14px] text-text-muted tabular-nums pb-1">
            / {stats.totalQuestions.toLocaleString("en-US")}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-[12px] uppercase tracking-wider text-text-muted">
        Problems solved
      </p>

      {/* Difficulty breakdown */}
      <div className="mt-5 space-y-3">
        <DifficultyBar
          label="Easy"
          solved={stats.easySolved}
          total={stats.easyTotal}
          color="#00b8a3"
        />
        <DifficultyBar
          label="Medium"
          solved={stats.mediumSolved}
          total={stats.mediumTotal}
          color="#ffc01e"
        />
        <DifficultyBar
          label="Hard"
          solved={stats.hardSolved}
          total={stats.hardTotal}
          color="#ff375f"
        />
      </div>

      {/* Stat chips */}
      <div className="mt-5 grid grid-cols-2 gap-2">
        {chips.slice(0, 4).map((chip) => (
          <StatChip key={chip.label} label={chip.label} value={chip.value} />
        ))}
      </div>

      <p
        className="mt-5 pt-4 border-t border-border-subtle inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors"
        style={{ color: accent }}
      >
        View profile <span aria-hidden="true">→</span>
      </p>
    </CardShell>
  );
}

function CodeforcesCard({ stats }: { stats: CodeforcesStats }) {
  const accent = "#4d9fff";
  const chips = [
    ...(stats.maxRating !== null
      ? [{ label: "Max rating", value: `${stats.maxRating}` }]
      : []),
    ...(stats.contestsAttended !== null
      ? [{ label: "Contests", value: `${stats.contestsAttended}` }]
      : []),
    ...(stats.problemsSolved !== null
      ? [{ label: "Solved", value: `${stats.problemsSolved}` }]
      : []),
    ...(stats.rank ? [{ label: "Rank", value: titleCase(stats.rank) }] : []),
  ];

  return (
    <CardShell
      title="Codeforces"
      source={`codeforces.com/profile/${codeforcesHandle}`}
      handle={codeforcesHandle}
      href={personalInfo.social.codeforces}
      accent={accent}
    >
      {/* Hero */}
      <div className="mt-5 flex items-end gap-2.5">
        <span className="text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums leading-none">
          {stats.rating ?? "—"}
        </span>
        {stats.maxRating !== null && stats.maxRating === stats.rating && (
          <span className="text-[14px] text-text-muted pb-1">rating</span>
        )}
      </div>
      <p className="mt-1.5 text-[12px] uppercase tracking-wider text-text-muted">
        Current rating
        {stats.rank ? ` · ${titleCase(stats.rank)}` : ""}
      </p>

      {/* Rating progress toward max */}
      {stats.rating !== null && stats.maxRating !== null && (
        <div className="mt-5">
          <div className="flex items-center justify-between text-[12px] mb-1.5">
            <span className="font-medium text-text-secondary">Peak</span>
            <span className="text-text-muted tabular-nums">
              <span className="text-text-secondary">{stats.rating}</span>
              {` / ${stats.maxRating}`}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${stats.maxRating > 0 ? Math.min(100, (stats.rating / stats.maxRating) * 100) : 0}%`,
                background: accent,
              }}
            />
          </div>
        </div>
      )}

      {chips.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-2">
          {chips.slice(0, 4).map((chip) => (
            <StatChip key={chip.label} label={chip.label} value={chip.value} />
          ))}
        </div>
      )}

      <p
        className="mt-5 pt-4 border-t border-border-subtle inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors"
        style={{ color: accent }}
      >
        View profile <span aria-hidden="true">→</span>
      </p>
    </CardShell>
  );
}

export default async function CodingProfiles() {
  const [leetcode, codeforces] = await Promise.all([
    fetchLeetCode(),
    fetchCodeforces(),
  ]);

  return (
    <section id="coding" className="relative px-6 py-24 section-glow">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <Badge icon={<Code size={14} />}>Competitive Programming</Badge>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            <span className="text-white">Coding </span>
            <span className="font-serif italic font-normal text-text-secondary">
              Profiles
            </span>
          </h2>
          <p className="mt-4 text-text-muted text-[15px] leading-relaxed">
            Live stats from my LeetCode and Codeforces profiles — ratings,
            problems solved, and streaks, refreshed hourly.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {leetcode ? (
            <LeetCodeCard stats={leetcode} />
          ) : (
            <ProfileLinkFallback
              title="LeetCode"
              source={`leetcode.com/${leetcodeHandle}`}
              href={personalInfo.social.leetcode}
              accent="#ffa116"
            />
          )}
          {codeforces ? (
            <CodeforcesCard stats={codeforces} />
          ) : (
            <ProfileLinkFallback
              title="Codeforces"
              source={`codeforces.com/profile/${codeforcesHandle}`}
              href={personalInfo.social.codeforces}
              accent="#4d9fff"
            />
          )}
        </div>
      </div>
    </section>
  );
}
