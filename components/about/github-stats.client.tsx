"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  FolderGit2,
  GitCommitVertical,
  GitFork,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";

import { GithubIcon } from "@/components/ui/brand-icons";
import { buttonVariants } from "@/components/ui/button";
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

const CACHE_KEY = "ishwar:github-stats:v2";
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const API_TIMEOUT_MS = 8000;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  CSS: "#563d7c",
  HTML: "#e34c26",
  SCSS: "#c6538c",
  Shell: "#89e051",
  Python: "#3572A5",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  MDX: "#fcb32c",
};

function getLanguageColor(language: string | null) {
  if (!language) return "#94a3b8";
  return LANGUAGE_COLORS[language] ?? "#94a3b8";
}

function formatNumber(value: number) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return `${value}`;
}

function formatShortDate(isoDate: string) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleDateString("en-IN", {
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
      throw new Error("GitHub API rate limit reached. Try again shortly.");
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

    const topRepos = [...repos]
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

    return {
      user,
      topLanguages,
      topRepos,
      starredTotal,
      latestPushLabel: latestPushIso ? formatShortDate(latestPushIso) : "Active",
    };
  }, [state]);

  return (
    <article className="rounded-3xl border border-border/80 bg-card/85 p-6 shadow-xs sm:p-7">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/65 pb-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-10 items-center justify-center rounded-2xl border border-border/75 bg-background text-foreground">
            <GithubIcon className="size-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                @{username}
              </h3>
              <span className="rounded-full border border-border/75 bg-background px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                GitHub
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Public repositories, language mix, and recent code pushes
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => void handleRefresh()}
            disabled={isRefreshing}
            aria-label="Refresh GitHub stats"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon-sm" }),
              "rounded-full border border-border/75 bg-background/70 text-muted-foreground hover:text-foreground",
            )}
          >
            <RefreshCw
              className={cn("size-3.5", isRefreshing && "animate-spin")}
            />
          </button>
          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer noopener"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-8 gap-1 rounded-full px-3 text-xs font-medium",
            )}
          >
            <span>Profile</span>
            <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href={repositoriesUrl}
            target="_blank"
            rel="noreferrer noopener"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-8 gap-1 rounded-full border border-border/70 px-3 text-xs font-medium",
            )}
          >
            <span>All Repos</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>

      {/* Loading State */}
      {state.status === "loading" ? (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-16 animate-pulse rounded-2xl border border-border/60 bg-background/50"
              />
            ))}
          </div>
          <div className="h-8 animate-pulse rounded-xl bg-background/50" />
          <div className="grid gap-2.5 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-20 animate-pulse rounded-2xl border border-border/60 bg-background/50"
              />
            ))}
          </div>
        </div>
      ) : null}

      {/* Error State */}
      {state.status === "error" ? (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-border/75 bg-background/70 p-4">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-500" />
          <div className="space-y-2">
            <p className="text-xs font-medium text-foreground">
              Live GitHub snapshot unavailable ({state.message})
            </p>
            <button
              type="button"
              onClick={() => void handleRefresh()}
              className={cn(
                buttonVariants({ variant: "outline", size: "xs" }),
                "rounded-full px-3",
              )}
            >
              Retry
            </button>
          </div>
        </div>
      ) : null}

      {/* Ready State — Unified Bento Content */}
      {state.status === "ready" && aggregated ? (
        <div className="mt-5 space-y-5">
          {/* 4 Compact Stat Tiles */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-2xl border border-border/70 bg-background/70 p-3">
              <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <FolderGit2 className="size-3.5" />
                Repos
              </p>
              <p className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
                {formatNumber(aggregated.user.public_repos)}
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-background/70 p-3">
              <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <Star className="size-3.5" />
                Stars
              </p>
              <p className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
                {formatNumber(aggregated.starredTotal)}
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-background/70 p-3">
              <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <Users className="size-3.5" />
                Followers
              </p>
              <p className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
                {formatNumber(aggregated.user.followers)}
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-background/70 p-3">
              <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <GitCommitVertical className="size-3.5" />
                Last Push
              </p>
              <p className="mt-1.5 text-sm font-semibold tracking-tight text-foreground pt-1">
                {aggregated.latestPushLabel}
              </p>
            </div>
          </div>

          {/* Native-style Stacked Multi-Language Bar */}
          {aggregated.topLanguages.length > 0 ? (
            <div className="space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Top Languages
              </p>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted">
                {aggregated.topLanguages.map((entry) => (
                  <div
                    key={`bar-${entry.language}`}
                    style={{
                      width: `${Math.max(entry.percentage, 3)}%`,
                      backgroundColor: getLanguageColor(entry.language),
                    }}
                    title={`${entry.language}: ${entry.percentage.toFixed(1)}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {aggregated.topLanguages.map((entry) => (
                  <span
                    key={`legend-${entry.language}`}
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    <span
                      aria-hidden
                      className="size-2 rounded-full"
                      style={{ backgroundColor: getLanguageColor(entry.language) }}
                    />
                    <span className="font-medium text-foreground/85">
                      {entry.language}
                    </span>
                    <span>{entry.percentage.toFixed(0)}%</span>
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {/* Top 4 Repositories */}
          {aggregated.topRepos.length > 0 ? (
            <div className="space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Selected Public Repositories
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {aggregated.topRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group/repo flex flex-col justify-between rounded-2xl border border-border/70 bg-background/70 p-3.5 transition-colors hover:border-border hover:bg-background"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-foreground group-hover/repo:text-primary">
                          {repo.name}
                        </p>
                        <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                      </div>
                      {repo.description ? (
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {repo.description}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
                      {repo.language ? (
                        <span className="inline-flex items-center gap-1">
                          <span
                            aria-hidden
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
                          <Star className="size-3" />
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
