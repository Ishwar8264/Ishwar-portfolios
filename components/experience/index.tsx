import {
  BriefcaseJobContrastIcon,
  CalendarCheckDuoStrokeIcon,
  CalendarDuoStrokeIcon,
  CheckTickCircleContrastIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GlobeIcon,
  MapPinContrastIcon,
  RocketShipDuoSolidIcon,
} from "@/components/icons/pika";
import TimelineSpine from "@/components/experience/timeline-spine.client";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { TechBadge } from "@/components/ui/tech-badge";
import { cn } from "@/lib/utils";
import type { ExperienceData } from "@/types/portfolio";

type ExperienceSectionProps = {
  experiences: ExperienceData[];
};

function isCurrentRole(item: ExperienceData) {
  return Boolean(item.current) || item.period.includes("Present");
}

function formatDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

const TRACK_STYLES = [
  {
    from: "#38bdf8",
    to: "#a855f7",
    dot: "bg-cyan-400",
    rocketTone: "text-cyan-500 dark:text-cyan-400",
    domainPill:
      "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 hover:border-cyan-400/60 hover:bg-cyan-500/16 dark:text-cyan-300",
  },
  {
    from: "#34d399",
    to: "#06b6d4",
    dot: "bg-emerald-400",
    rocketTone: "text-emerald-500 dark:text-emerald-400",
    domainPill:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 hover:border-emerald-400/60 hover:bg-emerald-500/16 dark:text-emerald-300",
  },
] as const;

export default function ExperienceSection({
  experiences,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden border-b border-border/70 py-12 sm:py-14"
    >
      {/* Subtle Studio Spotlight Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-12 left-[6%] h-[18rem] w-[28rem] rounded-full bg-cyan-500/8 blur-[120px]" />
        <div className="absolute bottom-8 right-[8%] h-[18rem] w-[26rem] rounded-full bg-indigo-500/8 blur-[120px]" />
      </div>

      <div className="mx-auto w-[min(1200px,94%)]">
        {/* Section Header */}
        <BlurFade inView delay={0.03} className="mb-7 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <BriefcaseJobContrastIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
            <span>Work Experience</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Production software engineering{" "}
            <AnimatedGradientText
              speed={1.1}
              colorFrom="#38bdf8"
              colorTo="#818cf8"
            >
              across startup product teams.
            </AnimatedGradientText>
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.96rem]">
            Full-time Software Engineer roles in Gurugram (Gurgaon), India at
            Riverhead Software Pvt. Ltd. and Recon Aesthetics — shipping Next.js,
            React &amp; TypeScript platforms with verified live product links.
          </p>
        </BlurFade>

        {/* Clean Lined Timeline — Exact 16px (left-4) shared axis for beam & milestone medallions */}
        <TimelineSpine>
          {experiences.map((item, index) => {
            const current = isCurrentRole(item);
            const PeriodIcon = current
              ? CalendarCheckDuoStrokeIcon
              : CalendarDuoStrokeIcon;

            return (
              <BlurFade
                key={`${item.company}-${item.period}`}
                inView
                delay={0.05 + index * 0.05}
              >
                <article className="relative sm:pl-12">
                  {/* Milestone Medallion — Exact left-4 -translate-x-1/2 (16.0px centerline!) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-6 left-4 z-10 hidden -translate-x-1/2 sm:flex"
                  >
                    {current ? (
                      <span className="relative flex size-8 items-center justify-center rounded-full border border-emerald-400/50 bg-background shadow-[0_0_22px_-2px_rgba(16,185,129,0.55),inset_0_1px_0_rgba(255,255,255,0.2)]">
                        <span className="absolute inline-flex size-5 animate-ping rounded-full bg-emerald-400/45 motion-reduce:hidden" />
                        <span className="relative inline-flex size-3 rounded-full bg-linear-to-tr from-emerald-400 to-cyan-300 shadow-[0_0_10px_#34d399]" />
                      </span>
                    ) : (
                      <span className="relative flex size-8 items-center justify-center rounded-full border border-cyan-400/45 bg-background shadow-[0_0_18px_-3px_rgba(56,189,248,0.42),inset_0_1px_0_rgba(255,255,255,0.16)]">
                        <span className="inline-flex size-2.5 rounded-full bg-linear-to-tr from-cyan-400 to-indigo-400 shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
                      </span>
                    )}
                  </div>

                  {/* Unified Role Card — Clean Spacing, No Excessive Nested Boxes */}
                  <div
                    className={cn(
                      "relative overflow-hidden rounded-3xl border bg-card/85 p-5 backdrop-blur-sm transition-colors sm:p-6",
                      current
                        ? "border-foreground/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_16px_40px_-24px_rgba(56,189,248,0.28)] dark:border-white/16"
                        : "border-foreground/13 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] hover:border-foreground/20 dark:border-white/14 dark:hover:border-white/22",
                    )}
                  >
                    {current ? (
                      <BorderBeam
                        size={140}
                        duration={10}
                        borderWidth={1.4}
                        borderRadius={24}
                        colorFrom="#38bdf8"
                        colorTo="#34d399"
                      />
                    ) : null}

                    {/* Top Header Row — Role, Company & Location on Left; Date & Current Badge on Right */}
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                            <BriefcaseJobContrastIcon className="size-4.5" />
                          </span>
                          <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                            {item.role}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="hidden text-muted-foreground/50 sm:inline"
                          >
                            ·
                          </span>
                          {item.companyUrl ? (
                            <a
                              href={item.companyUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1 text-sm font-semibold text-foreground/85 transition-colors hover:text-cyan-500 dark:hover:text-cyan-400"
                            >
                              <span>{item.company}</span>
                              <ExternalLinkSquareDuoStrokeIcon className="size-3.5 text-muted-foreground" />
                            </a>
                          ) : (
                            <span className="text-sm font-semibold text-foreground/85">
                              {item.company}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pl-0.5 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPinContrastIcon className="size-3.5 text-cyan-600 dark:text-cyan-400" />
                            <span>{item.location}</span>
                          </span>

                          {/* Quick Live Product Domain Links right in the header metadata */}
                          {item.productTracks && item.productTracks.length > 0 ? (
                            <div className="flex flex-wrap items-center gap-1.5">
                              {item.productTracks.map((track) =>
                                track.url ? (
                                  <a
                                    key={`hdr-${track.name}`}
                                    href={track.url}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="inline-flex items-center gap-1 rounded-full border border-foreground/13 bg-background/75 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground/85 transition-colors hover:border-cyan-400/55 hover:text-cyan-400 dark:border-white/14"
                                  >
                                    <GlobeIcon className="size-3 text-cyan-500 dark:text-cyan-400" />
                                    <span>{formatDomain(track.url)}</span>
                                    <ExternalLinkSquareDuoStrokeIcon className="size-2.5 text-muted-foreground" />
                                  </a>
                                ) : null,
                              )}
                            </div>
                          ) : null}
                        </div>
                      </div>

                      {/* Date & Current Conic Badge */}
                      <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/14 bg-background/80 px-3 py-1 font-mono text-[11px] font-medium text-foreground/85 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] dark:border-white/15">
                          <PeriodIcon
                            className={cn(
                              "size-3.5",
                              current
                                ? "text-emerald-500 dark:text-emerald-400"
                                : "text-cyan-500 dark:text-cyan-400",
                            )}
                          />
                          <span>{item.period}</span>
                        </span>

                        {current ? (
                          <div className="relative inline-flex overflow-hidden rounded-full p-px shadow-[0_0_18px_-5px_rgba(16,185,129,0.42)]">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(16,185,129,0.15)_0%,#34d399_38%,#38bdf8_58%,rgba(16,185,129,0.15)_100%)] motion-reduce:animate-none"
                            />
                            <span className="relative inline-flex items-center gap-1.5 rounded-full bg-background/92 px-2.5 py-1 backdrop-blur-md">
                              <span className="size-1.5 rounded-full bg-emerald-500" />
                              <AnimatedShinyText
                                shimmerWidth={60}
                                className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300"
                              >
                                Current
                              </AnimatedShinyText>
                            </span>
                          </div>
                        ) : null}
                      </div>
                    </div>

                    {/* Concise Summary */}
                    {item.summary ? (
                      <p className="mt-3.5 max-w-4xl text-sm leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>
                    ) : null}

                    {/* Shipped Live Products (Klakar & DiziVizi) — Clean 2-Col Spotlight Cards with Real Site Pills (Zero Duplicate Tech Rows) */}
                    {item.productTracks && item.productTracks.length > 0 ? (
                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        {item.productTracks.map((track, trackIdx) => {
                          const style =
                            TRACK_STYLES[trackIdx % TRACK_STYLES.length];
                          return (
                            <MagicCard
                              key={track.name}
                              gradientFrom={style.from}
                              gradientTo={style.to}
                              gradientSize={190}
                              gradientOpacity={0.11}
                              gradientColor="rgba(56, 189, 248, 0.13)"
                              className="rounded-2xl border border-foreground/12 bg-background/70 p-4 dark:border-white/13"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <RocketShipDuoSolidIcon
                                    className={cn(
                                      "size-4 shrink-0",
                                      style.rocketTone,
                                    )}
                                  />
                                  <h4 className="text-base font-semibold tracking-tight text-foreground">
                                    {track.name}
                                  </h4>
                                  {track.url ? (
                                    <a
                                      href={track.url}
                                      target="_blank"
                                      rel="noreferrer noopener"
                                      className={cn(
                                        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors",
                                        style.domainPill,
                                      )}
                                    >
                                      <span>{formatDomain(track.url)}</span>
                                      <ExternalLinkSquareDuoStrokeIcon className="size-3" />
                                    </a>
                                  ) : null}
                                </div>

                                <span className="font-mono text-[11px] text-muted-foreground">
                                  {track.period}
                                </span>
                              </div>

                              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                {track.tagline}
                              </p>

                              <ul className="mt-2.5 space-y-1.5">
                                {track.highlights.map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-foreground/88"
                                  >
                                    <span
                                      className={cn(
                                        "mt-1.5 size-1.5 shrink-0 rounded-full",
                                        style.dot,
                                      )}
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </MagicCard>
                          );
                        })}
                      </div>
                    ) : null}

                    {/* Engineering Impact Bullets — Clean Unboxed 2-Column Typography (Zero Box-in-Box Clutter) */}
                    <ul className="mt-4 grid gap-x-6 gap-y-2 border-t border-border/60 pt-4 sm:grid-cols-2">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground sm:text-[0.84rem]"
                        >
                          <CheckTickCircleContrastIcon className="mt-0.5 size-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Single Unified Interactive Tech Stack Bar — Official Brand SVGs + Real Official Site Links */}
                    {item.focusAreas && item.focusAreas.length > 0 ? (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-3.5">
                        {item.focusAreas.map((area) => (
                          <TechBadge
                            key={`${item.company}-${area}`}
                            name={area}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              </BlurFade>
            );
          })}
        </TimelineSpine>
      </div>
    </section>
  );
}
