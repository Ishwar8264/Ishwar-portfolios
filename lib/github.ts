import type {
  GithubCachedPayload,
  GithubRepo,
  GithubUser,
} from "@/components/about/github-stats.client";

const FALLBACK_SNAPSHOT: GithubCachedPayload = {
  fetchedAt: 1798575600000,
  user: {
    login: "Ishwar8264",
    name: "Ishwar Sahani",
    avatar_url: "https://avatars.githubusercontent.com/u/134927360?v=4",
    bio: "Software Engineer building Next.js, React & TypeScript production platforms.",
    followers: 2,
    following: 5,
    public_repos: 23,
    public_gists: 0,
    html_url: "https://github.com/Ishwar8264",
    created_at: "2023-05-29T09:44:27Z",
  },
  repos: [
    {
      id: 1,
      name: "nikharta-roop",
      html_url: "https://github.com/Ishwar8264/nikharta-roop",
      description:
        "Full-stack salon booking, beauty e-commerce, Better Auth & Admin Studio CMS platform.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-10-27T16:45:25Z",
      fork: false,
      archived: false,
    },
    {
      id: 2,
      name: "Ishwar-portfolios",
      html_url: "https://github.com/Ishwar8264/Ishwar-portfolios",
      description:
        "Next.js 16, React 19, TypeScript 6 & Tailwind CSS v4 static-exported engineering portfolio.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-12-29T20:30:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 3,
      name: "freelancer",
      html_url: "https://github.com/Ishwar8264/freelancer",
      description:
        "Software Engineer workspace — Next.js, React, Tailwind CSS, REST APIs & backend integrations.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-04-20T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 4,
      name: "thetrishapackersandmovers",
      html_url: "https://github.com/Ishwar8264/thetrishapackersandmovers",
      description:
        "Production logistics & relocation web application built with TypeScript and responsive UI.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-08-01T12:39:18Z",
      fork: false,
      archived: false,
    },
    {
      id: 5,
      name: "roop",
      html_url: "https://github.com/Ishwar8264/roop",
      description: "AI-assisted web application prototype built with TypeScript.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-06-06T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 6,
      name: "Nextjs2026",
      html_url: "https://github.com/Ishwar8264/Nextjs2026",
      description: "Modern Next.js App Router & Server Components architecture patterns.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-04-18T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 7,
      name: "roadmap-frontend",
      html_url: "https://github.com/Ishwar8264/roadmap-frontend",
      description: "TypeScript UI modules and interactive roadmap components.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-05-25T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 8,
      name: "TypeScript",
      html_url: "https://github.com/Ishwar8264/TypeScript",
      description: "Strict TypeScript type patterns, generics, and utility modules.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2023-08-09T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 9,
      name: "daily-DSA",
      html_url: "https://github.com/Ishwar8264/daily-DSA",
      description: "Data structures and algorithmic problem-solving in JavaScript.",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-04-01T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 10,
      name: "DAILY-JS",
      html_url: "https://github.com/Ishwar8264/DAILY-JS",
      description: "Modern ES6+ JavaScript patterns and asynchronous utilities.",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2025-08-20T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 11,
      name: "ReactUI",
      html_url: "https://github.com/Ishwar8264/ReactUI",
      description: "Reusable React UI component experiments.",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2025-02-07T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 12,
      name: "chatBot",
      html_url: "https://github.com/Ishwar8264/chatBot",
      description: "Interactive conversational UI experiment.",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2024-12-24T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 13,
      name: "Todos",
      html_url: "https://github.com/Ishwar8264/Todos",
      description: "Task workflow and state management app.",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2025-07-04T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 14,
      name: "Crud2025",
      html_url: "https://github.com/Ishwar8264/Crud2025",
      description: "Full CRUD workflow and API integration exercise.",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2024-12-16T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 15,
      name: "aws-static-website",
      html_url: "https://github.com/Ishwar8264/aws-static-website",
      description: "AWS static cloud hosting deployment setup.",
      language: "CSS",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-09-01T05:04:37Z",
      fork: false,
      archived: false,
    },
    {
      id: 16,
      name: "CSS",
      html_url: "https://github.com/Ishwar8264/CSS",
      description: "Modern CSS Grid, Flexbox, and layout experiments.",
      language: "CSS",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2024-12-22T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 17,
      name: "html5",
      html_url: "https://github.com/Ishwar8264/html5",
      description: "Semantic HTML5 markup and accessible document structure.",
      language: "HTML",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2024-06-28T12:00:00Z",
      fork: false,
      archived: false,
    },
    {
      id: 18,
      name: "llm",
      html_url: "https://github.com/Ishwar8264/llm",
      description: "Applied LLM and Python workflow experiments.",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: "2026-07-20T16:42:07Z",
      fork: false,
      archived: false,
    },
  ],
};

export async function getInitialGithubSnapshot(
  username = "Ishwar8264",
): Promise<GithubCachedPayload> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        signal: controller.signal,
        cache: "force-cache",
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100&type=owner`,
        {
          headers,
          signal: controller.signal,
          cache: "force-cache",
        },
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_SNAPSHOT;
    }

    const user = (await userRes.json()) as GithubUser;
    const repos = (await reposRes.json()) as GithubRepo[];

    if (!user?.login || !Array.isArray(repos)) {
      return FALLBACK_SNAPSHOT;
    }

    return {
      fetchedAt: Date.now(),
      user,
      repos: repos.filter((repo) => !repo.fork && !repo.archived),
    };
  } catch {
    return FALLBACK_SNAPSHOT;
  } finally {
    clearTimeout(timeout);
  }
}
