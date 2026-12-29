import {
  BriefcaseJobContrastIcon,
  CalendarCheckDuoStrokeIcon,
  CalendarDuoStrokeIcon,
  CheckTickCircleContrastIcon,
  ExternalLinkSquareDuoStrokeIcon,
  LayerThreeContrastIcon,
  MapPinContrastIcon,
  RocketShipDuoSolidIcon,
} from "@/components/icons/pika";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { cn } from "@/lib/utils";
import type { ExperienceData } from "@/types/portfolio";

type ExperienceSectionProps = {
  experiences: ExperienceData[];
};

function isCurrentRole(item: ExperienceData) {
  return Boolean(item.current) || item.period.includes("Present");
}

const TRACK_GRADIENTS = [
  { from: "#38bdf8", to: "#a855f7", dot: "bg-cyan-400", badgeTone: "text-cyan-500 dark:text-cyan-400" },
  { from: "#34d399", to: "#06b6d4", dot: "bg-emerald-400", badgeTone: "text-emerald-500 dark:text-emerald-400" },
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
        <div className="absolute top-16 left-[6%] h-[20rem] w-[28rem] rounded-full bg-cyan-500/8 blur-[120px]" />
        <div className="absolute bottom-10 right-[8%] h-[18rem] w-[26rem] rounded-full bg-indigo-500/8 blur-[120px]" />
      </div>

      <div className="mx-auto w-[min(1200px,94%)]">
        {/* Section Header */}
        <BlurFade inView delay={0.03} className="mb-8 max-w-3xl space-y-2.5">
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

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Full-time Software Engineer roles owning Next.js and React
            application modules end-to-end — from design systems and RBAC
            authentication to production releases.
          </p>
        </BlurFade>

        {/* Timeline List */}
        <div className="relative space-y-7">
          {experiences.map((item, index) => {
            const current = isCurrentRole(item);
            const isLast = index === experiences.length - 1;
            const PeriodIcon = current
              ? CalendarCheckDuoStrokeIcon
              : CalendarDuoStrokeIcon;

            return (
              <BlurFade
                key={`${item.company}-${item.period}`}
                inView
                delay={0.06 + index * 0.05}
              >
                <article className="relative grid gap-4 lg:grid-cols-[265px_minmax(0,1fr)] lg:gap-8">
                  {/* Left Timeline Rail with Glowing Connector Spine */}
                  <div className="relative flex flex-col gap-2.5 lg:pt-2 lg:pl-7">
                    {/* Vertical timeline spine + node on desktop */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 bottom-0 left-2 hidden lg:block"
                    >
                      {!isLast ? (
                        <div className="absolute top-4 -bottom-10 left-1/2 w-px -translate-x-1/2 bg-linear-to-b from-cyan-500/50 via-indigo-500/30 to-border/60" />
                      ) : null}
                      <span className="relative flex size-3 -translate-x-1/2 items-center justify-center">
                        {current ? (
                          <>
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                            <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
                          </>
                        ) : (
                          <span className="relative inline-flex size-2.5 rounded-full border border-cyan-400/60 bg-background ring-4 ring-cyan-500/10" />
                        )}
                      </span>
                    </div>

                    {/* Period + Current Conic Pill */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/14 bg-card/75 px-3 py-1 font-mono text-[11px] font-medium text-foreground/85 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-xs dark:border-white/15">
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
                          <span className="relative inline-flex items-center gap-1.5 rounded-full bg-background/92 px-2.5 py-0.5 backdrop-blur-md">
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

                    {/* Company Name */}
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        <BriefcaseJobContrastIcon className="size-4" />
                      </span>
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 transition-colors hover:text-cyan-500"
                        >
                          <span>{item.company}</span>
                          <ExternalLinkSquareDuoStrokeIcon className="size-3.5 text-muted-foreground" />
                        </a>
                      ) : (
                        <span>{item.company}</span>
                      )}
                    </div>

                    {/* Location */}
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPinContrastIcon className="size-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  {/* Right Engineering Card — Specular Hardware Border + Traveling BorderBeam on Current Role */}
                  <div
                    className={cn(
                      "relative overflow-hidden rounded-3xl border bg-card/85 p-6 backdrop-blur-sm transition-colors sm:p-7",
                      current
                        ? "border-foreground/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_16px_40px_-24px_rgba(56,189,248,0.28)] dark:border-white/16"
                        : "border-foreground/12 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] hover:border-foreground/20 dark:border-white/13 dark:hover:border-white/22",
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

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs font-medium text-muted-foreground">
                        {item.company}
                      </span>
                    </div>

                    {item.summary ? (
                      <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                        {item.summary}
                      </p>
                    ) : null}

                    {/* Nested Product Tracks (Klakar & DiziVizi) with Mouse-Spotlight MagicCards */}
                    {item.productTracks && item.productTracks.length > 0 ? (
                      <div className="mt-5 space-y-3">
                        <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                          <LayerThreeContrastIcon className="size-4 text-purple-500 dark:text-purple-400" />
                          <span>Key Product Tracks Shipped</span>
                        </p>

                        <div className="grid gap-3.5 md:grid-cols-2">
                          {item.productTracks.map((track, trackIdx) => {
                            const palette =
                              TRACK_GRADIENTS[trackIdx % TRACK_GRADIENTS.length];
                            return (
                              <MagicCard
                                key={track.name}
                                gradientFrom={palette.from}
                                gradientTo={palette.to}
                                gradientSize={200}
                                gradientOpacity={0.12}
                                gradientColor="rgba(56, 189, 248, 0.14)"
                                className="rounded-2xl border border-foreground/12 bg-background/75 p-4 dark:border-white/13"
                              >
                                <div className="flex h-full flex-col justify-between">
                                  <div>
                                    <div className="flex items-center justify-between gap-2">
                                      {track.url ? (
                                        <a
                                          href={track.url}
                                          target="_blank"
                                          rel="noreferrer noopener"
                                          className="group/track inline-flex items-center gap-1.5 text-base font-semibold text-foreground transition-colors hover:text-cyan-500 dark:hover:text-cyan-400"
                                        >
                                          <RocketShipDuoSolidIcon
                                            className={cn(
                                              "size-4 shrink-0",
                                              palette.badgeTone,
                                            )}
                                          />
                                          <span>{track.name}</span>
                                          <ExternalLinkSquareDuoStrokeIcon className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover/track:translate-x-0.5 group-hover/track:-translate-y-0.5 group-hover/track:text-cyan-400" />
                                        </a>
                                      ) : (
                                        <span className="inline-flex items-center gap-1.5 text-base font-semibold text-foreground">
                                          <RocketShipDuoSolidIcon
                                            className={cn(
                                              "size-4 shrink-0",
                                              palette.badgeTone,
                                            )}
                                          />
                                          <span>{track.name}</span>
                                        </span>
                                      )}

                                      <span className="font-mono text-[11px] font-medium text-muted-foreground">
                                        {track.period}
                                      </span>
                                    </div>

                                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                      {track.tagline}
                                    </p>

                                    <ul className="mt-3 space-y-1.5">
                                      {track.highlights.map((point) => (
                                        <li
                                          key={point}
                                          className="flex items-start gap-2 text-xs leading-relaxed text-foreground/88"
                                        >
                                          <span
                                            className={cn(
                                              "mt-1.5 size-1.5 shrink-0 rounded-full",
                                              palette.dot,
                                            )}
                                          />
                                          <span>{point}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div className="mt-3.5 flex flex-wrap gap-1.5 pt-2">
                                    {track.stack.map((tech) => (
                                      <span
                                        key={`${track.name}-${tech}`}
                                        className="rounded-md border border-foreground/12 bg-card/85 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground dark:border-white/12"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </MagicCard>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {/* Core Engineering Highlights Grid */}
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 rounded-2xl border border-foreground/10 bg-background/60 p-3.5 text-sm leading-relaxed text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-colors hover:border-cyan-500/30 dark:border-white/11"
                        >
                          <CheckTickCircleContrastIcon className="mt-0.5 size-4.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack Focus Pills */}
                    {item.focusAreas && item.focusAreas.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-border/65 pt-4">
                        {item.focusAreas.map((area) => (
                          <span
                            key={`${item.company}-${area}`}
                            className="rounded-full border border-foreground/12 bg-background/80 px-3 py-1 text-xs font-medium text-foreground/85 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors hover:border-cyan-400/45 dark:border-white/13"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
