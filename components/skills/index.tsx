import {
  CodeDuoStrokeIcon,
  DatabaseIcon,
  LayerThreeContrastIcon,
  LightningThunderElectricOnContrastIcon,
  ShieldIcon,
  SparkleAi01ContrastIcon,
} from "@/components/icons/pika";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { TechBadge } from "@/components/ui/tech-badge";
import type { SkillGroup } from "@/types/portfolio";

type SkillsSectionProps = {
  groups: SkillGroup[];
};

const PILLAR_THEMES = [
  {
    Icon: CodeDuoStrokeIcon,
    iconColor: "text-cyan-600 dark:text-cyan-400",
    ringBg: "border-cyan-500/30 bg-cyan-500/10",
    gradFrom: "#38bdf8",
    gradTo: "#818cf8",
  },
  {
    Icon: SparkleAi01ContrastIcon,
    iconColor: "text-purple-600 dark:text-purple-400",
    ringBg: "border-purple-500/30 bg-purple-500/10",
    gradFrom: "#a855f7",
    gradTo: "#ec4899",
  },
  {
    Icon: LayerThreeContrastIcon,
    iconColor: "text-indigo-600 dark:text-indigo-400",
    ringBg: "border-indigo-500/30 bg-indigo-500/10",
    gradFrom: "#818cf8",
    gradTo: "#38bdf8",
  },
  {
    Icon: DatabaseIcon,
    iconColor: "text-sky-600 dark:text-sky-400",
    ringBg: "border-sky-500/30 bg-sky-500/10",
    gradFrom: "#0ea5e9",
    gradTo: "#22d3ee",
  },
  {
    Icon: ShieldIcon,
    iconColor: "text-emerald-600 dark:text-emerald-400",
    ringBg: "border-emerald-500/30 bg-emerald-500/10",
    gradFrom: "#10b981",
    gradTo: "#38bdf8",
  },
  {
    Icon: LightningThunderElectricOnContrastIcon,
    iconColor: "text-amber-600 dark:text-amber-400",
    ringBg: "border-amber-500/30 bg-amber-500/10",
    gradFrom: "#f59e0b",
    gradTo: "#38bdf8",
  },
] as const;

export default function SkillsSection({ groups }: SkillsSectionProps) {
  const totalTechnologies = groups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  );

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden border-b border-border/70 py-12 sm:py-14"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-10 left-[12%] h-[18rem] w-[28rem] rounded-full bg-cyan-500/7 blur-[120px]" />
        <div className="absolute right-[10%] bottom-8 h-[18rem] w-[28rem] rounded-full bg-purple-500/7 blur-[120px]" />
      </div>

      <div className="mx-auto w-[min(1200px,94%)]">
        {/* Section Header */}
        <BlurFade
          inView
          delay={0.03}
          className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <CodeDuoStrokeIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
              <span>Engineering Stack</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Full-stack architecture,{" "}
              <AnimatedGradientText
                speed={1.1}
                colorFrom="#38bdf8"
                colorTo="#a855f7"
              >
                UI systems & production tooling.
              </AnimatedGradientText>
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.96rem]">
              Production Software Engineer toolkit spanning Next.js App Router,
              React 19, TypeScript, Tailwind CSS v4, Zustand, Mapbox GL,
              Node.js, PostgreSQL, Better Auth, and Core Web Vitals optimization.
            </p>
          </div>

          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-foreground/14 bg-card/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] dark:border-white/15">
            <span className="size-1.5 rounded-full bg-cyan-500" />
            <span>
              <strong className="font-semibold text-foreground">
                {totalTechnologies}
              </strong>{" "}
              technologies · Official docs linked
            </span>
          </div>
        </BlurFade>

        {/* Balanced 6-Card Bento Grid (2x3 on lg, 3x2 on md — Zero Empty Holes) */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => {
            const theme = PILLAR_THEMES[index % PILLAR_THEMES.length];
            const Icon = theme.Icon;

            return (
              <BlurFade
                key={group.title}
                inView
                delay={0.04 + index * 0.04}
                className="h-full"
              >
                <MagicCard
                  gradientFrom={theme.gradFrom}
                  gradientTo={theme.gradTo}
                  gradientSize={210}
                  gradientOpacity={0.11}
                  gradientColor="rgba(56, 189, 248, 0.12)"
                  className="h-full rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_16px_38px_-26px_rgba(56,189,248,0.22)] backdrop-blur-sm dark:border-white/16"
                >
                  <article className="flex h-full flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      {/* Card Top Row: Accent Pikaicon Medallion + Pillar Index */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`inline-flex size-9 shrink-0 items-center justify-center rounded-xl border shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] ${theme.ringBg} ${theme.iconColor}`}
                          >
                            <Icon className="size-4.5" />
                          </span>
                          <h3 className="truncate text-[0.98rem] font-bold tracking-tight text-foreground">
                            {group.title}
                          </h3>
                        </div>

                        <span className="shrink-0 rounded-full border border-foreground/12 bg-background/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground dark:border-white/13">
                          0{index + 1} · {group.items.length}
                        </span>
                      </div>

                      {group.description ? (
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {group.description}
                        </p>
                      ) : null}
                    </div>

                    {/* Official Brand SVG + Real Official Site Link Pills */}
                    <div className="flex flex-wrap gap-1.5 border-t border-border/60 pt-3.5">
                      {group.items.map((item) => (
                        <TechBadge
                          key={`${group.title}-${item}`}
                          name={item}
                        />
                      ))}
                    </div>
                  </article>
                </MagicCard>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
