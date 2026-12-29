import Image from "next/image";

import GithubStatsClient, {
  type GithubCachedPayload,
} from "@/components/about/github-stats.client";
import {
  AwardMedalContrastIcon,
  BriefcaseJobContrastIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GlobeIcon,
  LayerThreeContrastIcon,
  LightningThunderElectricOnContrastIcon,
  MapPinContrastIcon,
  ShieldIcon,
  UserIcon,
} from "@/components/icons/pika";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { TechBadge } from "@/components/ui/tech-badge";
import type { ProfileData } from "@/types/portfolio";

type AboutSectionProps = {
  profile: ProfileData;
  githubUrl: string;
  initialGithubData?: GithubCachedPayload | null;
};

const SHIPPED_PLATFORMS = [
  {
    name: "Klakar",
    domain: "klakar.com",
    href: "https://klakar.com/",
    tag: "42+ Countries",
  },
  {
    name: "DiziVizi",
    domain: "dizivizi.com",
    href: "https://dizivizi.com/",
    tag: "1.1M+ Videos",
  },
  {
    name: "Nikharta Roop",
    domain: "nikhartaroop.com",
    href: "https://nikhartaroop.com/",
    tag: "Full-Stack & Payments",
  },
] as const;

const ENGINEERING_PILLARS = [
  {
    Icon: LayerThreeContrastIcon,
    iconStyle:
      "border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    title: "End-to-End Product & API Architecture",
    detail:
      "From Figma UI systems to relational DB schemas, typed REST contracts, and full Admin Studio CMS flows.",
  },
  {
    Icon: ShieldIcon,
    iconStyle:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    title: "Auth, RBAC & Checkout Reliability",
    detail:
      "Multi-device sessions with Better Auth, role-based route guards, and UPI / Card payment pipelines.",
  },
  {
    Icon: LightningThunderElectricOnContrastIcon,
    iconStyle:
      "border-purple-500/30 bg-purple-500/10 text-purple-600 dark:text-purple-400",
    title: "Speed, Accessibility & SEO Craft",
    detail:
      "Server-first Next.js App Router, predictable Zustand state, keyboard-first a11y, and fast Core Web Vitals.",
  },
] as const;

const CORE_DAILY_STACK = [
  "Next.js App Router",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "Zustand",
  "Better Auth",
  "Mapbox GL",
  "Node.js",
  "PostgreSQL",
] as const;

function extractGithubUsername(profileUrl: string) {
  try {
    const parsedUrl = new URL(profileUrl);
    const [firstPathSegment] = parsedUrl.pathname
      .split("/")
      .filter((segment) => segment.length > 0);
    return firstPathSegment ?? "Ishwar8264";
  } catch {
    const [firstPathSegment] = profileUrl
      .replace("https://github.com/", "")
      .replace("http://github.com/", "")
      .split("/")
      .filter((segment) => segment.length > 0);
    return firstPathSegment ?? "Ishwar8264";
  }
}

export default function AboutSection({
  profile,
  githubUrl,
  initialGithubData = null,
}: AboutSectionProps) {
  const username = extractGithubUsername(githubUrl);
  const repositoriesUrl = `https://github.com/${username}?tab=repositories`;

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-b border-border/70 py-12 sm:py-14"
    >
      {/* Subtle Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-14 right-[14%] h-[18rem] w-[26rem] rounded-full bg-cyan-500/7 blur-[120px]" />
        <div className="absolute bottom-8 left-[10%] h-[18rem] w-[26rem] rounded-full bg-purple-500/7 blur-[120px]" />
      </div>

      <div className="mx-auto w-[min(1200px,94%)]">
        {/* Section Header */}
        <BlurFade inView delay={0.03} className="mb-7 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <UserIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
            <span>About &amp; Open Source</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Product-minded software engineering{" "}
            <AnimatedGradientText
              speed={1.1}
              colorFrom="#38bdf8"
              colorTo="#a855f7"
            >
              with clean code discipline.
            </AnimatedGradientText>
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.96rem]">
            How I approach end-to-end product architecture, collaborative team
            shipping, and open-source repositories.
          </p>
        </BlurFade>

        {/* Left & Right Stretched Bento Columns (Flush Top & Bottom) */}
        <div className="grid gap-5 lg:grid-cols-[1.03fr_0.97fr] lg:items-stretch lg:gap-6">
          {/* LEFT COLUMN: Structured Engineering Story + Education & Work Mode Tiles */}
          <div className="flex flex-col justify-between gap-4">
            <BlurFade inView delay={0.05} className="flex-1">
              <article className="flex h-full flex-col justify-between rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.13),0_16px_38px_-26px_rgba(56,189,248,0.22)] backdrop-blur-sm sm:p-6 dark:border-white/16">
                <div className="space-y-4">
                  {/* Identity Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/65 pb-4">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="relative shrink-0">
                        <div className="overflow-hidden rounded-2xl border border-foreground/16 bg-background p-0.5 shadow-sm dark:border-white/18">
                          <Image
                            src="/images/profile/img-1.webp"
                            alt={`${profile.name} portrait`}
                            width={160}
                            height={160}
                            sizes="60px"
                            className="size-13 rounded-[14px] object-cover object-center"
                          />
                        </div>
                        <span
                          aria-hidden="true"
                          className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full border-2 border-card bg-emerald-500"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-lg font-bold tracking-tight text-foreground">
                            {profile.name}
                          </h3>
                          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-cyan-700 dark:text-cyan-300">
                            {profile.role}
                          </span>
                        </div>

                        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <BriefcaseJobContrastIcon className="size-3.5 text-cyan-500 dark:text-cyan-400" />
                            <span>Riverhead Software Pvt. Ltd.</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPinContrastIcon className="size-3.5 text-purple-500 dark:text-purple-400" />
                            <span>{profile.location}</span>
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* High-Contrast Lead Statement (Replaces Flat Gray Wall of Text) */}
                  <div className="space-y-3">
                    <p className="text-[13.5px] leading-relaxed text-muted-foreground sm:text-[0.92rem]">
                      Building and scaling live Next.js, React &amp; TypeScript
                      web platforms as a{" "}
                      <strong className="font-semibold text-foreground">
                        Software Engineer
                      </strong>{" "}
                      at{" "}
                      <strong className="font-semibold text-foreground">
                        Riverhead Software Pvt. Ltd.
                      </strong>{" "}
                      in Gurugram (Gurgaon), India — bridging pixel-clean UI
                      systems with resilient backend APIs, database schemas, and
                      fast user experiences.
                    </p>

                    {/* Clickable Live Production Platforms Strip */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {SHIPPED_PLATFORMS.map((platform) => (
                        <a
                          key={platform.domain}
                          href={platform.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group/plat inline-flex items-center gap-1.5 rounded-full border border-foreground/14 bg-background/85 px-2.5 py-1 text-[11.5px] font-medium text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] dark:border-white/15"
                        >
                          <GlobeIcon className="size-3 text-cyan-500 dark:text-cyan-400" />
                          <span className="font-semibold text-foreground">
                            {platform.name}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            · {platform.tag}
                          </span>
                          <ExternalLinkSquareDuoStrokeIcon className="size-2.5 text-muted-foreground/75 transition-colors group-hover/plat:text-cyan-400" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* 3 Scannable Engineering Craft Cards */}
                  <div className="grid gap-2">
                    {ENGINEERING_PILLARS.map((pillar) => {
                      const Icon = pillar.Icon;
                      return (
                        <div
                          key={pillar.title}
                          className="flex items-start gap-3 rounded-2xl border border-foreground/12 bg-background/65 px-3.5 py-2.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] transition-colors hover:border-foreground/22 dark:border-white/13 dark:hover:border-white/22"
                        >
                          <span
                            className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg border ${pillar.iconStyle}`}
                          >
                            <Icon className="size-3.5" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold tracking-tight text-foreground sm:text-[13px]">
                              {pillar.title}
                            </p>
                            <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
                              {pillar.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Daily Core Stack Dock */}
                <div className="mt-4 border-t border-border/60 pt-3.5">
                  <p className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Daily Production Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {CORE_DAILY_STACK.map((tech) => (
                      <TechBadge key={`about-${tech}`} name={tech} />
                    ))}
                  </div>
                </div>
              </article>
            </BlurFade>

            {/* 2 Equal-Height Bottom Info Tiles */}
            <BlurFade inView delay={0.08}>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <MagicCard
                  gradientFrom="#a855f7"
                  gradientTo="#38bdf8"
                  gradientSize={170}
                  gradientOpacity={0.11}
                  gradientColor="rgba(168, 85, 247, 0.13)"
                  className="h-full rounded-2xl border border-foreground/15 bg-card/85 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.11)] dark:border-white/16"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-7 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/10 text-purple-600 dark:text-purple-400">
                      <AwardMedalContrastIcon className="size-4" />
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Education
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-bold tracking-tight text-foreground">
                    {profile.education}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {profile.educationInstitution}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-medium text-cyan-600 dark:text-cyan-300">
                    {profile.educationPeriod}
                  </p>
                </MagicCard>

                <MagicCard
                  gradientFrom="#38bdf8"
                  gradientTo="#10b981"
                  gradientSize={170}
                  gradientOpacity={0.11}
                  gradientColor="rgba(56, 189, 248, 0.13)"
                  className="h-full rounded-2xl border border-foreground/15 bg-card/85 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.11)] dark:border-white/16"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-7 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <MapPinContrastIcon className="size-4" />
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Location &amp; Work Mode
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-bold tracking-tight text-foreground">
                    Gurugram · Noida · Delhi NCR
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    On-site (NCR) · Bihar · North India · Remote
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-300">
                    IST (UTC+05:30) · English &amp; Hindi
                  </p>
                </MagicCard>
              </div>
            </BlurFade>
          </div>

          {/* RIGHT COLUMN: Unified GitHub & Open Source Bento Card */}
          <div id="github" className="min-w-0 scroll-mt-28">
            <BlurFade inView delay={0.07} className="h-full">
              <GithubStatsClient
                username={username}
                profileUrl={githubUrl}
                repositoriesUrl={repositoriesUrl}
                initialData={initialGithubData}
              />
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
