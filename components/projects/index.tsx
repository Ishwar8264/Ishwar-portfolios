import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

import { BlurFade } from "@/components/ui/blur-fade";
import { GithubIcon } from "@/components/ui/brand-icons";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import type { ProjectData } from "@/types/portfolio";

type ProjectsSectionProps = {
  projects: ProjectData[];
  enableCaseStudyLinks?: boolean;
};

export default function ProjectsSection({
  projects,
  enableCaseStudyLinks = false,
}: ProjectsSectionProps) {
  const flagshipProjects = projects.filter((p) => p.tier === "flagship");
  const clientProjects = projects.filter((p) => p.tier === "client");

  return (
    <section
      id="projects"
      className="relative isolate border-b border-border/70 py-12 sm:py-14"
    >
      <div className="mx-auto w-[min(1200px,94%)]">
        <BlurFade inView delay={0.03} className="mb-8 max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Featured Work
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Production platforms and shipped frontend builds.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Real-world startup products and commercial client deliveries built
            with Next.js, React, TypeScript, and modern UI engineering systems.
          </p>
        </BlurFade>

        {/* Tier 1: Flagship Production Platforms */}
        <div className="space-y-6">
          {flagshipProjects.map((project, index) => (
            <BlurFade
              key={project.slug}
              inView
              delay={0.06 + index * 0.06}
            >
              <article className="group grid items-center gap-6 rounded-3xl border border-border/80 bg-card/85 p-5 shadow-xs transition-colors hover:border-border sm:p-7 lg:grid-cols-[1.02fr_1fr] lg:gap-8">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open ${project.title} live platform`}
                  className="relative block overflow-hidden rounded-2xl border border-border/75 bg-muted"
                >
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    width={1440}
                    height={900}
                    sizes="(max-width: 1024px) 92vw, 48vw"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>

                <div className="flex min-w-0 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        {project.company
                          ? `${project.company} · ${project.period}`
                          : project.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-foreground/80">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    {project.highlights.length > 0 ? (
                      <ul className="mt-4 space-y-2">
                        {project.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/85 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary/80" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={`${project.slug}-${tech}`}
                          className="rounded-full border border-border/75 bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      {enableCaseStudyLinks && project.caseStudy ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className={cn(
                            buttonVariants({ variant: "default" }),
                            "h-9 gap-1.5 rounded-full px-4 text-xs font-semibold sm:text-sm",
                          )}
                        >
                          <span>Read Case Study</span>
                          <ArrowRight className="size-3.5" />
                        </Link>
                      ) : null}

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className={cn(
                          buttonVariants({
                            variant:
                              enableCaseStudyLinks && project.caseStudy
                                ? "outline"
                                : "default",
                          }),
                          "h-9 gap-1.5 rounded-full px-4 text-xs font-semibold sm:text-sm",
                        )}
                      >
                        <span>Visit Live Product</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={cn(
                            buttonVariants({ variant: "ghost" }),
                            "h-9 gap-1.5 rounded-full border border-border/70 px-3.5 text-xs font-medium",
                          )}
                        >
                          <GithubIcon className="size-3.5" />
                          <span>Source</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>

        {/* Tier 2: Client & Commercial Deliveries */}
        {clientProjects.length > 0 ? (
          <div className="mt-9 space-y-5">
            <BlurFade inView delay={0.08}>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Client &amp; Commercial Deliveries
                </h3>
                <div className="h-px flex-1 bg-border/70" />
              </div>
            </BlurFade>

            <div className="grid gap-5 md:grid-cols-2">
              {clientProjects.map((project, index) => (
                <BlurFade
                  key={project.slug}
                  inView
                  delay={0.1 + index * 0.05}
                >
                  <article className="group flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card/75 p-5 transition-colors hover:border-border sm:p-6">
                    <div>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Open ${project.title} live website`}
                        className="relative mb-4 block overflow-hidden rounded-2xl border border-border/70 bg-muted"
                      >
                        <Image
                          src={project.imageSrc}
                          alt={project.imageAlt}
                          width={1440}
                          height={900}
                          sizes="(max-width: 768px) 92vw, 45vw"
                          className="h-48 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </a>

                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-lg font-semibold tracking-tight text-foreground">
                            {project.title}
                          </h4>
                          <p className="text-xs font-medium text-muted-foreground">
                            {project.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-border/75 bg-background/80 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                          {project.status}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 space-y-4 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={`${project.slug}-${tech}`}
                            className="rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "h-8 gap-1.5 rounded-full px-3.5 text-xs font-medium",
                          )}
                        >
                          <span>Open Live Site</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                </BlurFade>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
