"use client";

import { useEffect, useMemo, useState } from "react";
import { GitFork, RefreshCw } from "lucide-react";

import {
  CalendarCheckDuoStrokeIcon,
  CodeDuoStrokeIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GithubSolidIcon,
  RocketShipContrastIcon,
  SparkleAi01ContrastIcon,
  StarIcon,
} from "@/components/icons/pika";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { cn } from "@/lib/utils";

export type GithubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
  public_gists: number;
  html_url: string;
  created_at?: string;
};

export type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

export type GithubCachedPayload = {
  fetchedAt: number;
  user: GithubUser;
  repos: GithubRepo[];
};

type GithubStatsClientProps = {
  username: string;
  profileUrl: string;
  repositoriesUrl: string;
  initialData?: GithubCachedPayload | null;
};

type FetchState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: GithubCachedPayload };

const CACHE_KEY = "ishwar:github-stats:v3";
const CACHE_TTL_MS = 60 * 60 * 1000;
const API_TIMEOUT_MS = 8000;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  CSS: "#6366f1",
  HTML: "#f97316",
  SCSS: "#c6538c",
  Shell: "#89e051",
  Python: "#38bdf8",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  MDX: "#fcb32c",
};

const REPO_DESCRIPTION_FALLBACKS: Record<string, string> = {
  "nikharta-roop":
    "Full-stack salon booking, beauty e-commerce, Better Auth & Admin Studio CMS platform.",
  "ishwar-portfolios":
    "Next.js 16, React 19, TypeScript 6 & Tailwind CSS v4 static-exported engineering portfolio.",
  freelancer:
    "Software Engineer workspace — Next.js, React, Tailwind CSS, REST APIs & backend integrations.",
  thetrishapackersandmovers:
    "Production logistics & relocation web platform built with TypeScript and responsive UI.",
  roop: "AI-assisted web application workspace built with TypeScript and Next.js.",
  nextjs2026:
    "Modern Next.js App Router, Server Components, and performance patterns.",
  "aws-static-website":
    "Static cloud deployment workflow and responsive layout configuration on AWS.",
  llm: "Applied LLM workflows and Python experimentation scripts.",
  auth: "Authentication, session handling, and protected route architecture.",
  "roadmap-frontend":
    "Interactive roadmap UI modules engineered with strict TypeScript.",
  "daily-dsa":
    "Data structures and algorithmic problem-solving practice in JavaScript.",
};

function getLanguageColor(language: string | null) {
  if (!language) return "#94a3b8";
  return LANGUAGE_COLORS[language] ?? "#94a3b8";
}

function getRepoDescription(repo: GithubRepo) {
  const fallback = REPO_DESCRIPTION_FALLBACKS[repo.name.toLowerCase()];
  if (repo.description && repo.description.trim().length > 10) {
    return repo.description.trim();
  }
  return (
    fallback ??
    (repo.language
      ? `${repo.language} engineering repository and modular implementation.`
      : "Public source code repository and engineering experiments.")
  );
}

function formatNumber(value: number) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return `${value}`;
}

function formatShortDate(isoDate: string) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Active";
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function readCache(): GithubCachedPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GithubCachedPayload;
    if (!parsed.fetchedAt || !parsed.user || !Array.isArray(parsed.repos)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(payload: GithubCachedPayload) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / privacy mode errors.
  }
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "GET",
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchGithubData(username: string): Promise<GithubCachedPayload> {
  const [userResponse, reposResponse] = await Promise.all([
    fetchWithTimeout(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      API_TIMEOUT_MS,
    ),
    fetchWithTimeout(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100&type=owner`,
      API_TIMEOUT_MS,
    ),
  ]);

  if (!userResponse.ok || !reposResponse.ok) {
    const status = !userResponse.ok ? userResponse.status : reposResponse.status;
    if (status === 403) {
      throw new Error("GitHub API rate limit reached.");
    }
    throw new Error(`GitHub API error (HTTP ${status}).`);
  }

  const user = (await userResponse.json()) as GithubUser;
  const repos = (await reposResponse.json()) as GithubRepo[];

  return {
    fetchedAt: Date.now(),
    user,
    repos: repos.filter((repo) => !repo.fork && !repo.archived),
  };
}

export default function GithubStatsClient({
  username,
  profileUrl,
  repositoriesUrl,
  initialData = null,
}: GithubStatsClientProps) {
  const [state, setState] = useState<FetchState>(() =>
    initialData ? { status: "ready", data: initialData } : { status: "loading" },
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const fresh = await fetchGithubData(username);
      writeCache(fresh);
      setState({ status: "ready", data: fresh });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load GitHub data.";
      if (state.status !== "ready") {
        setState({ status: "error", message });
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      await Promise.resolve();
      if (cancelled) return;

      const cached = readCache();
      if (cached) {
        if (!initialData || cached.fetchedAt > initialData.fetchedAt) {
          setState({ status: "ready", data: cached });
        }
        if (Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
          return;
        }
      } else if (
        initialData &&
        Date.now() - initialData.fetchedAt < CACHE_TTL_MS
      ) {
        return;
      }

      try {
        const fresh = await fetchGithubData(username);
        if (cancelled) return;
        writeCache(fresh);
        setState({ status: "ready", data: fresh });
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof Error ? err.message : "Failed to load GitHub data.";
        if (!cached && !initialData) {
          setState({ status: "error", message });
        }
      }
    };

    void init();
    return () => {
      cancelled = true;
    };
  }, [username, initialData]);

  const aggregated = useMemo(() => {
    if (state.status !== "ready") return null;
    const { repos, user } = state.data;

    const languageCounts = new Map<string, number>();
    let starredTotal = 0;

    for (const repo of repos) {
      if (repo.language) {
        languageCounts.set(
          repo.language,
          (languageCounts.get(repo.language) ?? 0) + 1,
        );
      }
      starredTotal += repo.stargazers_count;
    }

    const totalLangRepos = Array.from(languageCounts.values()).reduce(
      (sum, count) => sum + count,
      0,
    );

    const topLanguages = Array.from(languageCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([language, count]) => ({
        language,
        count,
        percentage: totalLangRepos === 0 ? 0 : (count / totalLangRepos) * 100,
      }));

    // Exclude pure compiled Pages deploy mirror & empty profile README repo from featured 4 cards
    const excludedNames = new Set([
      `${username.toLowerCase()}.github.io`,
      username.toLowerCase(),
    ]);

    const candidateRepos = repos.filter(
      (r) => !excludedNames.has(r.name.toLowerCase()),
    );

    const topRepos = [...(candidateRepos.length >= 4 ? candidateRepos : repos)]
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return (
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
        );
      })
      .slice(0, 4);

    const latestPushIso = repos.reduce<string | null>((latest, repo) => {
      if (!latest) return repo.pushed_at;
      return new Date(repo.pushed_at) > new Date(latest)
        ? repo.pushed_at
        : latest;
    }, null);

    const createdYear = user.created_at
      ? new Date(user.created_at).getFullYear()
      : 2023;

    return {
      user,
      topLanguages,
      primaryLanguage: topLanguages[0]?.language ?? "TypeScript",
      primaryLanguageShare: topLanguages[0]
        ? `${Math.round(topLanguages[0].percentage)}%`
        : "Core",
      topRepos,
      starredTotal,
      sinceYear: Number.isNaN(createdYear) ? 2023 : createdYear,
      latestPushLabel: latestPushIso ? formatShortDate(latestPushIso) : "Active",
    };
  }, [state, username]);

  return (
    <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.13),0_18px_42px_-26px_rgba(56,189,248,0.24)] backdrop-blur-sm sm:p-6 dark:border-white/16">
      <BorderBeam
        size={130}
        duration={12}
        borderWidth={1.3}
        borderRadius={24}
        colorFrom="#38bdf8"
        colorTo="#a855f7"
      />

      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/65 pb-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-foreground/15 bg-background/90 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] dark:border-white/16">
            <GithubSolidIcon className="size-5" />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={profileUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="truncate text-base font-bold tracking-tight text-foreground transition-colors hover:text-cyan-500 sm:text-lg dark:hover:text-cyan-300"
              >
                @{username}
              </a>

              <div className="relative inline-flex overflow-hidden rounded-full p-px">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(16,185,129,0.15)_0%,#34d399_40%,#38bdf8_60%,rgba(16,185,129,0.15)_100%)] motion-reduce:animate-none"
                />
                <span className="relative inline-flex items-center gap-1 rounded-full bg-background/92 px-2 py-0.5 backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  <AnimatedShinyText
                    shimmerWidth={60}
                    className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300"
                  >
                    Open Source
                  </AnimatedShinyText>
                </span>
              </div>
            </div>

            <p className="truncate text-xs text-muted-foreground">
              Public repositories, language distribution &amp; recent pushes
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => void handleRefresh()}
            disabled={isRefreshing}
            aria-label="Refresh GitHub stats"
            title="Refresh live GitHub snapshot"
            className="inline-flex size-8 items-center justify-center rounded-full border border-foreground/14 bg-background/80 text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-colors hover:border-cyan-400/50 hover:text-foreground disabled:opacity-50 dark:border-white/15"
          >
            <RefreshCw
              className={cn("size-3.5", isRefreshing && "animate-spin")}
            />
          </button>

          <a
            href={repositoriesUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/15 bg-background/85 px-3 text-xs font-semibold text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] hover:text-foreground dark:border-white/16"
          >
            <span>All Repos</span>
            <ExternalLinkSquareDuoStrokeIcon className="size-3 text-cyan-500 dark:text-cyan-400" />
          </a>
        </div>
      </div>

      {/* Loading Skeleton (only shown if initialData wasn't passed) */}
      {state.status === "loading" ? (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-16 animate-pulse rounded-2xl border border-border/60 bg-background/50"
              />
            ))}
          </div>
          <div className="h-9 animate-pulse rounded-xl bg-background/50" />
          <div className="grid gap-2.5 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-24 animate-pulse rounded-2xl border border-border/60 bg-background/50"
              />
            ))}
          </div>
        </div>
      ) : null}

      {/* Error State */}
      {state.status === "error" ? (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-foreground/14 bg-background/75 p-4 dark:border-white/15">
          <p className="text-xs text-muted-foreground">
            Live GitHub snapshot temporarily rate-limited ({state.message})
          </p>
          <button
            type="button"
            onClick={() => void handleRefresh()}
            className="rounded-full border border-foreground/15 bg-card px-3 py-1 text-xs font-semibold text-foreground hover:border-cyan-400/50"
          >
            Retry
          </button>
        </div>
      ) : null}

      {/* Ready State — Unified Bento Content */}
      {state.status === "ready" && aggregated ? (
        <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
          {/* 4 High-Signal Engineering Stat Tiles */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <MagicCard
              gradientFrom="#38bdf8"
              gradientTo="#818cf8"
              gradientSize={130}
              gradientOpacity={0.12}
              gradientColor="rgba(56, 189, 248, 0.14)"
              className="rounded-2xl border border-foreground/13 bg-background/75 px-3 py-2.5 dark:border-white/14"
            >
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                <CodeDuoStrokeIcon className="size-3.5 text-cyan-500 dark:text-cyan-400" />
                <span>Repos</span>
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {formatNumber(aggregated.user.public_repos)}
              </p>
            </MagicCard>

            <MagicCard
              gradientFrom="#38bdf8"
              gradientTo="#a855f7"
              gradientSize={130}
              gradientOpacity={0.12}
              gradientColor="rgba(56, 189, 248, 0.14)"
              className="rounded-2xl border border-foreground/13 bg-background/75 px-3 py-2.5 dark:border-white/14"
            >
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                <SparkleAi01ContrastIcon className="size-3.5 text-purple-500 dark:text-purple-400" />
                <span>Top Lang</span>
              </p>
              <p className="mt-1 truncate text-sm font-bold tracking-tight text-foreground sm:text-base">
                {aggregated.primaryLanguage}
              </p>
            </MagicCard>

            <MagicCard
              gradientFrom="#10b981"
              gradientTo="#38bdf8"
              gradientSize={130}
              gradientOpacity={0.12}
              gradientColor="rgba(16, 185, 129, 0.14)"
              className="rounded-2xl border border-foreground/13 bg-background/75 px-3 py-2.5 dark:border-white/14"
            >
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {aggregated.starredTotal > 0 ? (
                  <>
                    <StarIcon className="size-3.5 text-amber-500 dark:text-amber-400" />
                    <span>Stars</span>
                  </>
                ) : (
                  <>
                    <CalendarCheckDuoStrokeIcon className="size-3.5 text-emerald-500 dark:text-emerald-400" />
                    <span>Since</span>
                  </>
                )}
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {aggregated.starredTotal > 0
                  ? formatNumber(aggregated.starredTotal)
                  : aggregated.sinceYear}
              </p>
            </MagicCard>

            <MagicCard
              gradientFrom="#818cf8"
              gradientTo="#a855f7"
              gradientSize={130}
              gradientOpacity={0.12}
              gradientColor="rgba(129, 140, 248, 0.14)"
              className="rounded-2xl border border-foreground/13 bg-background/75 px-3 py-2.5 dark:border-white/14"
            >
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                <RocketShipContrastIcon className="size-3.5 text-indigo-500 dark:text-indigo-400" />
                <span>Updated</span>
              </p>
              <p className="mt-1.5 truncate text-xs font-bold tracking-tight text-foreground sm:text-sm">
                {aggregated.latestPushLabel}
              </p>
            </MagicCard>
          </div>

          {/* Stacked Multi-Language Bar + Pills */}
          {aggregated.topLanguages.length > 0 ? (
            <div className="rounded-2xl border border-foreground/13 bg-background/65 p-3.5 dark:border-white/14">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Language Breakdown
                </p>
                <span className="font-mono text-[10.5px] font-medium text-cyan-600 dark:text-cyan-300">
                  {aggregated.primaryLanguage} · {aggregated.primaryLanguageShare}
                </span>
              </div>

              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted/80 p-px ring-1 ring-white/10">
                {aggregated.topLanguages.map((entry) => (
                  <div
                    key={`bar-${entry.language}`}
                    style={{
                      width: `${Math.max(entry.percentage, 4)}%`,
                      backgroundColor: getLanguageColor(entry.language),
                    }}
                    className="first:rounded-l-full last:rounded-r-full"
                    title={`${entry.language}: ${entry.percentage.toFixed(1)}%`}
                  />
                ))}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1">
                {aggregated.topLanguages.map((entry) => (
                  <span
                    key={`legend-${entry.language}`}
                    className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full ring-1 ring-white/20"
                      style={{
                        backgroundColor: getLanguageColor(entry.language),
                      }}
                    />
                    <span className="font-semibold text-foreground/90">
                      {entry.language}
                    </span>
                    <span className="font-mono text-[10px]">
                      {entry.percentage.toFixed(0)}%
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {/* Top 4 Source Repositories */}
          {aggregated.topRepos.length > 0 ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Selected Public Repositories
                </p>
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 font-mono text-[10.5px] font-medium text-cyan-600 transition-colors hover:text-cyan-500 dark:text-cyan-300"
                >
                  <span>github.com/{username}</span>
                  <ExternalLinkSquareDuoStrokeIcon className="size-2.5" />
                </a>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {aggregated.topRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group/repo flex h-full flex-col justify-between rounded-2xl border border-foreground/13 bg-background/75 p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/55 hover:bg-cyan-500/[0.06] hover:shadow-[0_12px_28px_-18px_rgba(56,189,248,0.4)] dark:border-white/14"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate font-mono text-xs font-bold text-foreground transition-colors group-hover/repo:text-cyan-600 sm:text-[13px] dark:group-hover/repo:text-cyan-300">
                          {repo.name}
                        </p>
                        <ExternalLinkSquareDuoStrokeIcon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/75 transition-transform duration-200 group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5 group-hover/repo:text-cyan-400" />
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-muted-foreground">
                        {getRepoDescription(repo)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/50 pt-2 text-[10.5px] text-muted-foreground">
                      <div className="flex items-center gap-2.5">
                        {repo.language ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-foreground/85">
                            <span
                              aria-hidden="true"
                              className="size-2 rounded-full"
                              style={{
                                backgroundColor: getLanguageColor(repo.language),
                              }}
                            />
                            {repo.language}
                          </span>
                        ) : null}

                        {repo.stargazers_count > 0 ? (
                          <span className="inline-flex items-center gap-1">
                            <StarIcon className="size-3 text-amber-400" />
                            {formatNumber(repo.stargazers_count)}
                          </span>
                        ) : null}

                        {repo.forks_count > 0 ? (
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="size-3" />
                            {formatNumber(repo.forks_count)}
                          </span>
                        ) : null}
                      </div>

                      <span className="font-mono text-[10px]">
                        {formatShortDate(repo.pushed_at)}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
