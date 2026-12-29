import Image from "next/image";

import {
  ArrowRightStrokeIcon,
  AwardMedalContrastIcon,
  BriefcaseJobContrastIcon,
  CodeDuoStrokeIcon,
  DownloadBarDownDuoStrokeIcon,
  GithubSolidIcon,
  LayerThreeContrastIcon,
  LinkedinSolidIcon,
  MapPinContrastIcon,
  RocketShipDuoSolidIcon,
  SparkleAi01SolidIcon,
} from "@/components/icons/pika";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import CopyEmailButton from "@/components/ui/copy-email-button.client";
import { MagicCard } from "@/components/ui/magic-card";
import { resumeHref } from "@/content/profile";
import { cn } from "@/lib/utils";
import type { ContactData, ProfileData } from "@/types/portfolio";

type HomeSectionProps = {
  profile: ProfileData;
  contact: ContactData;
};

const SECONDARY_PILL_BORDER =
  "border border-foreground/15 bg-card/75 text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_2px_10px_-3px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-200 dark:border-white/16";

export default function HomeSection({ profile, contact }: HomeSectionProps) {
  const proofMetrics = [
    {
      label: "Experience",
      value: profile.experienceYears,
      detail: "Production React & Next.js",
      from: "#38bdf8",
      to: "#6366f1",
      icon: AwardMedalContrastIcon,
      iconTone:
        "border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    },
    {
      label: "Current Team",
      value: "Riverhead Software",
      detail: "Shipping Klakar & DiziVizi",
      from: "#34d399",
      to: "#06b6d4",
      icon: BriefcaseJobContrastIcon,
      iconTone:
        "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Core Focus",
      value: "Next.js • TypeScript",
      detail: "React 19 • Zustand • Better Auth",
      from: "#a855f7",
      to: "#38bdf8",
      icon: LayerThreeContrastIcon,
      iconTone:
        "border-purple-500/25 bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
  ] as const;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-border/70"
    >
      {/* 2027 Aceternity / Linear Studio Spotlights + Masked Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--border)_65%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--border)_65%,transparent)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_80%_65%_at_50%_28%,black_32%,transparent_100%)] opacity-65" />
        <div className="absolute -top-24 left-[12%] h-[22rem] w-[34rem] rounded-full bg-cyan-500/14 blur-[110px]" />
        <div className="absolute top-12 right-[8%] h-[24rem] w-[28rem] rounded-full bg-indigo-500/14 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-[min(1200px,94%)] items-center gap-8 pt-22 pb-10 sm:pt-24 sm:pb-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-10 lg:pt-25 lg:pb-14">
        {/* Left Column — Precision Borders, Specular Edges & Pikaicons Variants */}
        <div className="min-w-0 flex flex-col justify-center gap-5">
          <BlurFade inView delay={0.03}>
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Availability Pill — Conic Animated Rim + Crisp Inner Glass Surface */}
              <div className="relative inline-flex overflow-hidden rounded-full p-px shadow-[0_0_22px_-6px_rgba(16,185,129,0.38)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(16,185,129,0.15)_0%,#34d399_35%,#38bdf8_55%,rgba(16,185,129,0.15)_100%)] motion-reduce:animate-none"
                />
                <span className="relative inline-flex items-center gap-2 rounded-full bg-background/92 px-3.5 py-1.5 backdrop-blur-xl">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  <AnimatedShinyText
                    shimmerWidth={90}
                    className="text-xs font-medium text-emerald-700 dark:text-emerald-300"
                  >
                    {profile.availability}
                  </AnimatedShinyText>
                </span>
              </div>

              {/* Location Pill — Matching Specular Hardware Edge */}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/14 bg-card/75 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-md dark:border-white/15">
                <MapPinContrastIcon className="size-4 text-cyan-600 dark:text-cyan-400" />
                Gurugram, India
              </span>
            </div>
          </BlurFade>

          {/* Primary Identity & Gradient Typography — 100% SSR Readable */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <CodeDuoStrokeIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
              <span>{profile.role}</span>
            </div>

            <h1 className="text-4xl leading-[1.06] font-bold tracking-tight sm:text-5xl lg:text-[3.85rem]">
              <span className="bg-linear-to-b from-foreground via-foreground to-foreground/72 bg-clip-text text-transparent">
                Ishwar{" "}
              </span>
              <AnimatedGradientText
                speed={1.15}
                colorFrom="#38bdf8"
                colorTo="#a855f7"
                className="drop-shadow-[0_0_24px_rgba(56,189,248,0.18)]"
              >
                Sahani
              </AnimatedGradientText>
              <span className="sr-only">
                {" "}
                — Software Engineer in Gurugram, India (Next.js, React &amp;
                TypeScript)
              </span>
            </h1>

            <p className="max-w-2xl text-lg leading-snug font-medium tracking-tight text-foreground/90 sm:text-2xl">
              Software Engineer building{" "}
              <AnimatedGradientText
                speed={1}
                colorFrom="#22d3ee"
                colorTo="#818cf8"
                className="font-semibold"
              >
                fast, scalable Next.js, React &amp; TypeScript
              </AnimatedGradientText>{" "}
              applications.
            </p>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[0.96rem]">
              {profile.heroPitch}
            </p>
          </div>

          {/* CTA Row — Uniform 40px (h-10) Rail with Spinning Conic Border & Specular Glass Borders */}
          <BlurFade inView delay={0.08}>
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              {/* Primary CTA — 360° Laser-Sharp 1.5px Spinning Conic Gradient Border */}
              <a
                href="#projects"
                className="group/cta relative inline-flex h-10 shrink-0 overflow-hidden rounded-full p-[1.5px] shadow-[0_0_28px_-6px_rgba(56,189,248,0.48)] transition-all duration-200 hover:shadow-[0_0_34px_-4px_rgba(129,140,248,0.62)] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none active:translate-y-px"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[-1000%] animate-[spin_3.6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#22d3ee_0%,#818cf8_32%,#c084fc_52%,rgba(56,189,248,0.2)_76%,#22d3ee_100%)] motion-reduce:animate-none"
                />
                <span className="relative inline-flex h-full w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors group-hover/cta:bg-slate-900">
                  <span>View Projects</span>
                  <ArrowRightStrokeIcon className="size-4 text-cyan-300 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                </span>
              </a>

              {/* Secondary CTA — Crisp Specular Glass Border + Cyan Rim Glow on Hover */}
              <a
                href={resumeHref}
                download
                className={cn(
                  SECONDARY_PILL_BORDER,
                  "group/resume inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap outline-none select-none hover:border-cyan-400/55 hover:bg-cyan-500/[0.07] hover:text-foreground hover:shadow-[inset_0_1px_0_0_rgba(103,232,249,0.3),0_0_22px_-6px_rgba(56,189,248,0.42)] focus-visible:ring-2 focus-visible:ring-ring/60 active:translate-y-px",
                )}
              >
                <DownloadBarDownDuoStrokeIcon className="size-4 text-cyan-600 transition-transform duration-200 group-hover/resume:translate-y-0.5 dark:text-cyan-400" />
                <span>Resume PDF</span>
              </a>

              {/* Copy Email CTA — Matching Specular Glass Border + Indigo/Emerald Rim Glow */}
              <CopyEmailButton email={contact.email} />

              {/* Social Circle Buttons — Exact 40px (size-10) Height + Specular Glass Border */}
              <div className="flex items-center gap-2">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Open Ishwar Sahani GitHub profile"
                  className={cn(
                    SECONDARY_PILL_BORDER,
                    "inline-flex size-10 items-center justify-center rounded-full text-muted-foreground hover:border-cyan-400/55 hover:bg-cyan-500/[0.07] hover:text-foreground hover:shadow-[inset_0_1px_0_0_rgba(103,232,249,0.28),0_0_18px_-5px_rgba(56,189,248,0.4)] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none active:translate-y-px",
                  )}
                >
                  <GithubSolidIcon className="size-4.5" />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Open Ishwar Sahani LinkedIn profile"
                  className={cn(
                    SECONDARY_PILL_BORDER,
                    "inline-flex size-10 items-center justify-center rounded-full text-muted-foreground hover:border-sky-400/55 hover:bg-sky-500/[0.07] hover:text-foreground hover:shadow-[inset_0_1px_0_0_rgba(125,211,252,0.28),0_0_18px_-5px_rgba(14,165,233,0.4)] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none active:translate-y-px",
                  )}
                >
                  <LinkedinSolidIcon className="size-4.5" />
                </a>
              </div>
            </div>
          </BlurFade>

          {/* 3-Metric Bento Strip -> Contrast Variant inside Tinted Glass Badges */}
          <BlurFade inView delay={0.12}>
            <dl className="grid gap-3 pt-1 sm:grid-cols-3">
              {proofMetrics.map((metric) => {
                const MetricIcon = metric.icon;
                return (
                  <MagicCard
                    key={metric.label}
                    gradientFrom={metric.from}
                    gradientTo={metric.to}
                    gradientSize={180}
                    gradientOpacity={0.12}
                    gradientColor="rgba(56, 189, 248, 0.14)"
                    className="rounded-2xl border border-foreground/12 bg-card/80 px-4 py-3.5 dark:border-white/12"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {metric.label}
                      </dt>
                      <span
                        className={cn(
                          "inline-flex size-7 items-center justify-center rounded-lg border",
                          metric.iconTone,
                        )}
                      >
                        <MetricIcon className="size-4" />
                      </span>
                    </div>
                    <dd className="mt-1.5 text-base font-semibold tracking-tight text-foreground">
                      {metric.value}
                    </dd>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {metric.detail}
                    </p>
                  </MagicCard>
                );
              })}
            </dl>
          </BlurFade>
        </div>

        {/* Right Column — Portrait Frame with Dual BorderBeam & Solid / Duo-Solid Micro-Chips */}
        <BlurFade
          inView
          delay={0.1}
          className="flex min-w-0 items-center lg:justify-end"
        >
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-linear-to-tr from-cyan-500/20 via-indigo-500/15 to-purple-500/20 opacity-75 blur-2xl"
            />

            <div className="group relative overflow-hidden rounded-3xl border border-foreground/14 bg-card/90 p-2.5 shadow-xl backdrop-blur-sm dark:border-white/15">
              <BorderBeam
                size={150}
                duration={9}
                borderWidth={1.6}
                borderRadius={24}
                colorFrom="#38bdf8"
                colorTo="#a855f7"
              />
              <BorderBeam
                size={110}
                duration={9}
                delay={4.5}
                borderWidth={1.6}
                borderRadius={24}
                colorFrom="#34d399"
                colorTo="#38bdf8"
              />

              <div className="relative overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="/images/profile/img-2.webp"
                  alt={`${profile.name} — ${profile.role} in Gurugram, India`}
                  width={960}
                  height={1200}
                  priority
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="h-[min(48svh,455px)] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02] lg:h-[min(56svh,490px)]"
                />

                <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-slate-950/78 px-3 py-1 font-mono text-[11px] font-medium text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-md">
                  <SparkleAi01SolidIcon className="size-3.5 text-cyan-400" />
                  <span>Next.js 16 • TS</span>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-black/75 via-black/25 to-transparent"
                />

                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl border border-white/18 bg-slate-950/82 px-3.5 py-2.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                      <RocketShipDuoSolidIcon className="size-3.5 shrink-0 text-emerald-400" />
                      <span className="truncate">Riverhead Software Pvt. Ltd.</span>
                    </p>
                    <p className="truncate text-xs text-slate-200">
                      Building Klakar &amp; DiziVizi · Aug 2025 — Present
                    </p>
                  </div>
                  <Image
                    src="/images/profile/ishwar-logo.png"
                    alt="Ishwar brand mark"
                    width={28}
                    height={28}
                    className="size-7 shrink-0 rounded-md object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
