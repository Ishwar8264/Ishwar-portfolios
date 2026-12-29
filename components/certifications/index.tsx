import CertPreviewDialog from "@/components/certifications/cert-preview-dialog.client";
import {
  AwardMedalContrastIcon,
  CalendarCheckDuoStrokeIcon,
  CheckTickCircleSolidIcon,
  ExternalLinkSquareDuoStrokeIcon,
  LinkedinSolidIcon,
  SparkleAi01ContrastIcon,
} from "@/components/icons/pika";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { TechBadge } from "@/components/ui/tech-badge";
import type { CertificationData } from "@/types/portfolio";

type CertificationsSectionProps = {
  certifications: CertificationData[];
};

function IssuerBrandMark({ issuer }: { issuer: string }) {
  const key = issuer.toLowerCase();

  if (key.includes("anthropic")) {
    return (
      <svg
        viewBox="0 0 128 128"
        className="size-5 shrink-0"
        aria-hidden="true"
      >
        <rect width="128" height="128" rx="28" fill="#18181B" />
        <path
          fill="#D97757"
          d="M74.4 30h14.7l22.9 68H96.8L74.4 30ZM39.2 30h15.6l22.8 68H62.3l-4.4-14.1H35.9L31.4 98H16l23.2-68Zm7.7 20.6-6.9 21.8h13.8l-6.9-21.8Z"
        />
      </svg>
    );
  }

  if (key.includes("hackerrank")) {
    return (
      <svg
        viewBox="0 0 128 128"
        className="size-5 shrink-0"
        aria-hidden="true"
      >
        <path
          fill="#00EA64"
          d="M64 6 114.2 35v58L64 122 13.8 93V35L64 6Z"
        />
        <path
          fill="#090D16"
          d="M44 40h11v18h18V40h11v48H73V69H55v19H44V40Z"
        />
      </svg>
    );
  }

  if (key.includes("ducat")) {
    return (
      <AwardMedalContrastIcon className="size-5 text-cyan-600 dark:text-cyan-400" />
    );
  }

  return (
    <SparkleAi01ContrastIcon className="size-5 text-purple-600 dark:text-purple-400" />
  );
}

const CARD_GRADIENTS = [
  { from: "#f97316", to: "#a855f7" },
  { from: "#10b981", to: "#38bdf8" },
  { from: "#38bdf8", to: "#818cf8" },
  { from: "#a855f7", to: "#38bdf8" },
] as const;

export default function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      className="relative isolate overflow-hidden border-b border-border/70 py-12 sm:py-14"
    >
      {/* Ambient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-12 left-[10%] h-[16rem] w-[26rem] rounded-full bg-emerald-500/6 blur-[120px]" />
        <div className="absolute right-[10%] bottom-8 h-[16rem] w-[26rem] rounded-full bg-purple-500/7 blur-[120px]" />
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
              <AwardMedalContrastIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
              <span>Certifications &amp; Credentials</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Verified engineering{" "}
              <AnimatedGradientText
                speed={1.1}
                colorFrom="#38bdf8"
                colorTo="#a855f7"
              >
                &amp; applied AI credentials.
              </AnimatedGradientText>
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.96rem]">
              Validated technical milestones across React architecture,
              full-stack MERN engineering, and Anthropic AI foundations.
            </p>
          </div>

          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-foreground/14 bg-card/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] dark:border-white/15">
            <CheckTickCircleSolidIcon className="size-3.5 text-emerald-500" />
            <span>
              <strong className="font-semibold text-foreground">
                {certifications.length}
              </strong>{" "}
              Verified Credentials
            </span>
          </div>
        </BlurFade>

        {/* Balanced 2x2 Equal-Height Credentials Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert, index) => {
            const grad = CARD_GRADIENTS[index % CARD_GRADIENTS.length];

            return (
              <BlurFade
                key={cert.title}
                inView
                delay={0.04 + index * 0.04}
                className="h-full"
              >
                <MagicCard
                  gradientFrom={grad.from}
                  gradientTo={grad.to}
                  gradientSize={210}
                  gradientOpacity={0.11}
                  gradientColor="rgba(56, 189, 248, 0.12)"
                  className="h-full rounded-3xl border border-foreground/15 bg-card/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.13),0_16px_38px_-26px_rgba(56,189,248,0.22)] backdrop-blur-sm sm:p-6 dark:border-white/16"
                >
                  <article className="flex h-full flex-col justify-between gap-4">
                    <div className="space-y-3">
                      {/* Header Row: Issuer Medallion + Title + Verified Pill */}
                      <div className="flex flex-wrap items-start justify-between gap-2.5">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-foreground/15 bg-background/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] dark:border-white/16">
                            <IssuerBrandMark issuer={cert.issuer} />
                          </span>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              {cert.issuerUrl ? (
                                <a
                                  href={cert.issuerUrl}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-600 transition-colors hover:text-cyan-500 dark:text-cyan-300"
                                >
                                  <span>{cert.issuer}</span>
                                  <ExternalLinkSquareDuoStrokeIcon className="size-2.5" />
                                </a>
                              ) : (
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                  {cert.issuer}
                                </p>
                              )}
                            </div>

                            <h3 className="mt-0.5 text-base font-bold tracking-tight text-foreground sm:text-lg">
                              {cert.title}
                            </h3>
                          </div>
                        </div>

                        {cert.result ? (
                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-emerald-700 dark:text-emerald-300">
                            <CheckTickCircleSolidIcon className="size-3 text-emerald-500" />
                            <span>{cert.result}</span>
                          </span>
                        ) : null}
                      </div>

                      {/* Date & Credential ID Strip */}
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                        {cert.issuedAt ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/12 bg-background/70 px-2.5 py-0.5 dark:border-white/13">
                            <CalendarCheckDuoStrokeIcon className="size-3.5 text-cyan-500 dark:text-cyan-400" />
                            <span>Issued {cert.issuedAt}</span>
                          </span>
                        ) : null}

                        {cert.kind ? (
                          <span className="rounded-full border border-foreground/12 bg-background/70 px-2.5 py-0.5 dark:border-white/13">
                            {cert.kind}
                          </span>
                        ) : null}

                        {cert.credentialId ? (
                          <span className="rounded-full border border-foreground/12 bg-background/70 px-2.5 py-0.5 dark:border-white/13">
                            ID: {cert.credentialId}
                          </span>
                        ) : null}
                      </div>

                      {/* Description */}
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-[0.88rem]">
                        {cert.description}
                      </p>
                    </div>

                    {/* Skills + Unified Bottom Action Bar */}
                    <div className="space-y-3 border-t border-border/60 pt-3.5">
                      {cert.skills && cert.skills.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {cert.skills.map((skill) => (
                            <TechBadge
                              key={`${cert.title}-${skill}`}
                              name={skill}
                            />
                          ))}
                        </div>
                      ) : null}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <CertPreviewDialog certification={cert} />

                          {cert.credentialUrl ? (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/15 bg-background/85 px-3 text-xs font-semibold text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] hover:text-foreground dark:border-white/16"
                            >
                              <span>Official Track</span>
                              <ExternalLinkSquareDuoStrokeIcon className="size-3 text-cyan-500 dark:text-cyan-400" />
                            </a>
                          ) : null}
                        </div>

                        {cert.proofUrl ? (
                          <a
                            href={cert.proofUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/14 bg-background/75 px-3 text-xs font-medium text-muted-foreground transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/50 hover:text-foreground dark:border-white/15"
                          >
                            <LinkedinSolidIcon className="size-3.5 text-[#0A66C2] dark:text-sky-400" />
                            <span>LinkedIn Proof</span>
                            <ExternalLinkSquareDuoStrokeIcon className="size-3" />
                          </a>
                        ) : null}
                      </div>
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
