import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import FooterSection from "@/components/footer";
import {
  ArrowRightStrokeIcon,
  CheckTickCircleContrastIcon,
  CodeDuoStrokeIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GlobeIcon,
  LayerThreeContrastIcon,
  LightningThunderElectricOnContrastIcon,
  RocketShipDuoSolidIcon,
} from "@/components/icons/pika";
import {
  ProjectGalleryShowcase,
  ProjectGalleryTriggerButton,
} from "@/components/projects/project-gallery.client";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { TechBadge } from "@/components/ui/tech-badge";
import { contactData, profileData } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { absoluteUrl, getSiteUrl, siteConfig } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

function getProjectBySlug(slug: string) {
  return featuredProjects.find((project) => project.slug === slug) ?? null;
}

function formatDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const canonicalUrl = absoluteUrl(`/projects/${project.slug}`);
  const title = `${project.title} Case Study — ${project.role}`;

  return {
    title,
    description: project.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: `${project.title} — ${project.subtitle} | ${siteConfig.name}`,
      description: project.description,
      siteName: siteConfig.name,
      images: [
        {
          url: absoluteUrl(project.imageSrc),
          width: 1600,
          height: 964,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} Case Study | ${siteConfig.name}`,
      description: project.description,
      images: [absoluteUrl(project.imageSrc)],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const domain = formatDomain(project.liveUrl);
  const pageUrl = absoluteUrl(`/projects/${project.slug}`);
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

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Featured Work",
            item: `${siteUrl}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: project.title,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        description: project.description,
        url: project.liveUrl,
        image: galleryItems.map((img) => absoluteUrl(img.src)),
        author: {
          "@type": "Person",
          "@id": `${siteUrl}#person`,
          name: siteConfig.name,
          jobTitle: profileData.role,
        },
        keywords: project.stack.join(", "),
      },
    ],
  };

  const otherProjects = featuredProjects.filter((p) => p.slug !== project.slug);

  return (
    <main className="min-h-svh bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudyJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative isolate overflow-hidden pt-24 pb-12 sm:pt-26 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute top-12 left-[10%] h-[20rem] w-[30rem] rounded-full bg-cyan-500/8 blur-[120px]" />
          <div className="absolute right-[10%] bottom-12 h-[20rem] w-[30rem] rounded-full bg-purple-500/8 blur-[120px]" />
        </div>

        <div className="mx-auto w-[min(1200px,94%)] space-y-6">
          {/* Breadcrumb & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#projects"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/15 bg-card/85 px-3.5 text-xs font-semibold text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] dark:border-white/16"
            >
              <ArrowRightStrokeIcon className="size-3.5 rotate-180 text-cyan-500 dark:text-cyan-400" />
              <span>Back to Featured Work</span>
            </Link>

            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <RocketShipDuoSolidIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
              <span>Engineering Case Study</span>
            </div>
          </div>

          {/* Primary Showcase Card */}
          <article className="relative overflow-hidden rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_18px_44px_-26px_rgba(56,189,248,0.28)] backdrop-blur-sm sm:p-7 dark:border-white/16">
            <BorderBeam
              size={160}
              duration={11}
              borderWidth={1.4}
              borderRadius={24}
              colorFrom="#38bdf8"
              colorTo="#a855f7"
            />

            <div className="grid gap-6 md:grid-cols-[0.95fr_1.05fr] md:items-stretch lg:gap-7">
              <ProjectGalleryShowcase
                slug={project.slug}
                projectTitle={project.title}
                liveUrl={project.liveUrl}
                images={galleryItems}
              />

              <div className="flex min-w-0 flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-muted-foreground">
                      {project.company
                        ? `${project.company} · ${project.period}`
                        : project.period}
                    </span>

                    <div className="relative inline-flex overflow-hidden rounded-full p-px">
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
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        {project.title}
                      </h1>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-cyan-700 transition-colors hover:border-cyan-400/60 dark:text-cyan-300"
                      >
                        <GlobeIcon className="size-3" />
                        <span>{domain}</span>
                        <ExternalLinkSquareDuoStrokeIcon className="size-2.5" />
                      </a>
                      <span className="rounded-full border border-foreground/13 bg-background/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground dark:border-white/14">
                        {project.role}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-semibold text-foreground/90 sm:text-base">
                      <AnimatedGradientText
                        speed={1.1}
                        colorFrom="#38bdf8"
                        colorTo="#a855f7"
                      >
                        {project.subtitle}
                      </AnimatedGradientText>
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {project.description}
                  </p>
                </div>

                {project.metrics && project.metrics.length > 0 ? (
                  <dl className="grid grid-cols-3 gap-2.5">
                    {project.metrics.map((metric) => (
                      <MagicCard
                        key={`${project.slug}-${metric.label}`}
                        gradientFrom="#38bdf8"
                        gradientTo="#a855f7"
                        gradientSize={140}
                        gradientOpacity={0.12}
                        gradientColor="rgba(56, 189, 248, 0.14)"
                        className="h-full rounded-xl border border-foreground/13 bg-background/75 px-3 py-2.5 dark:border-white/14"
                      >
                        <dd className="text-base font-bold tracking-tight text-foreground sm:text-xl">
                          {metric.value}
                        </dd>
                        <dt className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                          {metric.label}
                        </dt>
                      </MagicCard>
                    ))}
                  </dl>
                ) : null}

                <ul className="space-y-2 border-t border-border/60 pt-3.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-[0.85rem]"
                    >
                      <CheckTickCircleContrastIcon className="mt-0.5 size-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Tech & CTA Dock */}
            <div className="mt-5 flex flex-col gap-3 border-t border-border/65 pt-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.stack.map((tech) => (
                  <TechBadge key={`${project.slug}-${tech}`} name={tech} />
                ))}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <ProjectGalleryTriggerButton
                  slug={project.slug}
                  count={galleryItems.length}
                />

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group/live relative inline-flex h-9 shrink-0 overflow-hidden rounded-full p-[1.5px] shadow-[0_0_24px_-6px_rgba(56,189,248,0.48)] transition-all duration-200 hover:shadow-[0_0_30px_-4px_rgba(168,85,247,0.58)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[-1000%] animate-[spin_3.6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#22d3ee_0%,#818cf8_32%,#c084fc_52%,rgba(56,189,248,0.2)_76%,#22d3ee_100%)] motion-reduce:animate-none"
                  />
                  <span className="relative inline-flex h-full w-full items-center justify-center gap-1.5 rounded-full bg-slate-950 px-4 text-xs font-semibold text-white">
                    <GlobeIcon className="size-3.5 text-cyan-300" />
                    <span>Visit {domain}</span>
                    <ExternalLinkSquareDuoStrokeIcon className="size-3 text-cyan-200" />
                  </span>
                </a>
              </div>
            </div>
          </article>

          {/* Deep-Dive Architecture & Impact Bento Grid */}
          {project.caseStudy ? (
            <div className="grid gap-4 md:grid-cols-3">
              <MagicCard
                gradientFrom="#38bdf8"
                gradientTo="#818cf8"
                gradientSize={190}
                gradientOpacity={0.11}
                gradientColor="rgba(56, 189, 248, 0.12)"
                className="rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] dark:border-white/16"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">
                  <CodeDuoStrokeIcon className="size-4" />
                  <span>Product &amp; Problem</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  {project.caseStudy.overview}
                </p>
                <p className="mt-2.5 border-t border-border/60 pt-2.5 text-xs leading-relaxed text-muted-foreground">
                  <strong className="font-semibold text-foreground">
                    Key Challenge:
                  </strong>{" "}
                  {project.caseStudy.challenge}
                </p>
              </MagicCard>

              <MagicCard
                gradientFrom="#818cf8"
                gradientTo="#a855f7"
                gradientSize={190}
                gradientOpacity={0.11}
                gradientColor="rgba(168, 85, 247, 0.12)"
                className="rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] dark:border-white/16"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-purple-600 dark:text-purple-400">
                  <LayerThreeContrastIcon className="size-4" />
                  <span>System Architecture</span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.caseStudy.architecture.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                    >
                      <CheckTickCircleContrastIcon className="mt-0.5 size-3.5 shrink-0 text-purple-500 dark:text-purple-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </MagicCard>

              <MagicCard
                gradientFrom="#10b981"
                gradientTo="#38bdf8"
                gradientSize={190}
                gradientOpacity={0.11}
                gradientColor="rgba(16, 185, 129, 0.12)"
                className="rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] dark:border-white/16"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
                  <LightningThunderElectricOnContrastIcon className="size-4" />
                  <span>Production Impact</span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.caseStudy.impact.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                    >
                      <CheckTickCircleContrastIcon className="mt-0.5 size-3.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </MagicCard>
            </div>
          ) : null}

          {/* Other Flagship Case Studies Switcher */}
          {otherProjects.length > 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-foreground/14 bg-card/75 px-4 py-3 dark:border-white/15">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                More Production Case Studies
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {otherProjects.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/projects/${other.slug}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/15 bg-background/85 px-3.5 text-xs font-semibold text-foreground/90 transition-all hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] dark:border-white/16"
                  >
                    <span>{other.title}</span>
                    <ArrowRightStrokeIcon className="size-3 text-cyan-500 dark:text-cyan-400" />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <FooterSection profile={profileData} contact={contactData} />
    </main>
  );
}
