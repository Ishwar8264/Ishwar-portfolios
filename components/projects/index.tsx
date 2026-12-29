import Link from "next/link";

import {
  ArrowRightStrokeIcon,
  CheckTickCircleContrastIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GlobeIcon,
  RocketShipDuoSolidIcon,
} from "@/components/icons/pika";
import {
  ProjectGalleryShowcase,
  ProjectGalleryTriggerButton,
} from "@/components/projects/project-gallery.client";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { TechBadge } from "@/components/ui/tech-badge";
import type { ProjectData } from "@/types/portfolio";

type ProjectsSectionProps = {
  projects: ProjectData[];
};

function formatDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden border-b border-border/70 py-12 sm:py-14"
    >
      {/* Subtle Ambient Spotlight Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-12 right-[10%] h-[20rem] w-[30rem] rounded-full bg-purple-500/8 blur-[120px]" />
        <div className="absolute bottom-8 left-[8%] h-[18rem] w-[28rem] rounded-full bg-cyan-500/8 blur-[120px]" />
      </div>

      <div className="mx-auto w-[min(1200px,94%)]">
        {/* Section Header */}
        <BlurFade inView delay={0.03} className="mb-7 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <RocketShipDuoSolidIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
            <span>Featured Work</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Production platforms{" "}
            <AnimatedGradientText
              speed={1.1}
              colorFrom="#38bdf8"
              colorTo="#a855f7"
            >
              shipped for real users.
            </AnimatedGradientText>
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.96rem]">
            Live Next.js, React, TypeScript &amp; full-stack engineering case
            studies — Klakar, DiziVizi, and Nikharta Roop — with multi-screen
            product walkthroughs, architecture breakdowns, and live deployments.
          </p>
        </BlurFade>

        {/* Left-Right Balanced Project Showcases (Side-by-side from 768px md+ upward!) */}
        <div className="space-y-6">
          {projects.map((project, index) => {
            const domain = formatDomain(project.liveUrl);
            const galleryItems =
              project.gallery && project.gallery.length > 0
                ? project.gallery
                : [
                    {
                      src: project.imageSrc,
                      alt: project.imageAlt,
                      label: "Overview",
                      title: project.title,
                      caption: project.description,
                    },
                  ];

            return (
              <BlurFade
                key={project.slug}
                inView
                delay={0.05 + index * 0.05}
              >
                <article className="relative overflow-hidden rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_18px_44px_-26px_rgba(56,189,248,0.28)] backdrop-blur-sm sm:p-6 dark:border-white/16">
                  <BorderBeam
                    size={150}
                    duration={11}
                    initialOffset={(index * 33) % 100}
                    borderWidth={1.4}
                    borderRadius={24}
                    colorFrom="#38bdf8"
                    colorTo="#a855f7"
                  />

                  {/* Always Side-by-Side Left & Right from md (768px+) upward with Equal Stretched Height */}
                  <div className="grid gap-5 md:grid-cols-[0.94fr_1.06fr] md:items-stretch md:gap-6 lg:gap-7">
                    {/* LEFT: Browser Preview + 5 Thumbnails */}
                    <ProjectGalleryShowcase
                      slug={project.slug}
                      projectTitle={project.title}
                      liveUrl={project.liveUrl}
                      images={galleryItems}
                    />

                    {/* RIGHT: Overview + 3 Metrics + Highlights — Flush Top & Bottom with Left */}
                    <div className="flex min-w-0 flex-col justify-between gap-3.5">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-muted-foreground">
                            {project.company
                              ? `${project.company} · ${project.period}`
                              : project.period}
                          </span>

                          <div className="relative inline-flex overflow-hidden rounded-full p-px shadow-[0_0_18px_-5px_rgba(16,185,129,0.42)]">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(16,185,129,0.15)_0%,#34d399_38%,#38bdf8_58%,rgba(16,185,129,0.15)_100%)] motion-reduce:animate-none"
                            />
                            <span className="relative inline-flex items-center gap-1.5 rounded-full bg-background/92 px-2.5 py-0.5 backdrop-blur-md">
                              <span className="size-1.5 rounded-full bg-emerald-500" />
                              <AnimatedShinyText
                                shimmerWidth={70}
                                className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300"
                              >
                                {project.status}
                              </AnimatedShinyText>
                            </span>
                          </div>
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                              {project.title}
                            </h3>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/18 dark:text-cyan-300"
                            >
                              <GlobeIcon className="size-3" />
                              <span>{domain}</span>
                              <ExternalLinkSquareDuoStrokeIcon className="size-2.5" />
                            </a>
                            <span className="rounded-full border border-foreground/13 bg-background/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground dark:border-white/14">
                              {project.role}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-foreground/88 sm:text-sm">
                            {project.subtitle}
                          </p>
                        </div>

                        <p className="text-xs leading-relaxed text-muted-foreground sm:text-[0.86rem]">
                          {project.description}
                        </p>
                      </div>

                      {/* 3 Equal-Height Metrics */}
                      {project.metrics && project.metrics.length > 0 ? (
                        <dl className="grid grid-cols-3 gap-2">
                          {project.metrics.map((metric) => (
                            <MagicCard
                              key={`${project.slug}-${metric.label}`}
                              gradientFrom="#38bdf8"
                              gradientTo="#a855f7"
                              gradientSize={130}
                              gradientOpacity={0.12}
                              gradientColor="rgba(56, 189, 248, 0.14)"
                              className="h-full rounded-xl border border-foreground/13 bg-background/75 px-3 py-2.5 dark:border-white/14"
                            >
                              <dd className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                                {metric.value}
                              </dd>
                              <dt className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                                {metric.label}
                              </dt>
                            </MagicCard>
                          ))}
                        </dl>
                      ) : null}

                      {/* Engineering Highlights */}
                      {project.highlights.length > 0 ? (
                        <ul className="space-y-2 border-t border-border/60 pt-3">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-[0.82rem]"
                            >
                              <CheckTickCircleContrastIcon className="mt-0.5 size-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>

                  {/* Unified Bottom Tech & CTA Dock */}
                  <div className="mt-4 flex flex-col gap-3 border-t border-border/65 pt-3.5 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.stack.map((tech) => (
                        <TechBadge
                          key={`${project.slug}-${tech}`}
                          name={tech}
                        />
                      ))}
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <ProjectGalleryTriggerButton
                        slug={project.slug}
                        count={galleryItems.length}
                      />

                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-foreground/15 bg-background/85 px-3.5 text-xs font-semibold text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:-translate-y-px hover:border-purple-400/55 hover:bg-purple-500/[0.08] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none dark:border-white/16"
                      >
                        <span>Case Study</span>
                        <ArrowRightStrokeIcon className="size-3.5 text-purple-500 dark:text-purple-400" />
                      </Link>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group/live relative inline-flex h-9 shrink-0 overflow-hidden rounded-full p-[1.5px] shadow-[0_0_24px_-6px_rgba(56,189,248,0.48)] transition-all duration-200 hover:shadow-[0_0_30px_-4px_rgba(168,85,247,0.58)] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none active:translate-y-px"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-[-1000%] animate-[spin_3.6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#22d3ee_0%,#818cf8_32%,#c084fc_52%,rgba(56,189,248,0.2)_76%,#22d3ee_100%)] motion-reduce:animate-none"
                        />
                        <span className="relative inline-flex h-full w-full items-center justify-center gap-1.5 rounded-full bg-slate-950 px-4 text-xs font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors group-hover/live:bg-slate-900">
                          <GlobeIcon className="size-3.5 text-cyan-300" />
                          <span>Visit {domain}</span>
                          <ExternalLinkSquareDuoStrokeIcon className="size-3 text-cyan-200 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                        </span>
                      </a>
                    </div>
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
