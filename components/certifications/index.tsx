import { Award, ArrowUpRight, BadgeCheck } from "lucide-react";

import CertPreviewDialog from "@/components/certifications/cert-preview-dialog.client";
import { BlurFade } from "@/components/ui/blur-fade";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import type { CertificationData } from "@/types/portfolio";

type CertificationsSectionProps = {
  certifications: CertificationData[];
};

export default function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      className="relative isolate border-b border-border/70 py-12 sm:py-14"
    >
      <div className="mx-auto w-[min(1200px,94%)]">
        <BlurFade inView delay={0.03} className="mb-8 max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Certifications
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Verified technical certifications and applied AI credentials.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Focused milestones across React engineering, full-stack web
            development, and modern AI workflows.
          </p>
        </BlurFade>

        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <BlurFade
              key={cert.title}
              inView
              delay={0.05 + index * 0.04}
            >
              <article className="flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card/80 p-6 transition-colors hover:border-border">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border/75 bg-background text-foreground">
                        <Award className="size-4.5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {cert.issuer}
                        </p>
                        <h3 className="mt-0.5 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                          {cert.title}
                        </h3>
                      </div>
                    </div>

                    {cert.result ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
                        <BadgeCheck className="size-3" />
                        {cert.result}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    {cert.issuedAt ? <span>Issued {cert.issuedAt}</span> : null}
                    {cert.issuedAt && cert.credentialId ? (
                      <span aria-hidden>·</span>
                    ) : null}
                    {cert.credentialId ? (
                      <span className="font-mono text-[11px]">
                        ID: {cert.credentialId}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 space-y-4 pt-2">
                  {cert.skills && cert.skills.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={`${cert.title}-${skill}`}
                          className="rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {cert.imageSrc || cert.credentialUrl || cert.proofUrl ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <CertPreviewDialog certification={cert} />

                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "sm" }),
                            "h-8 gap-1 rounded-full border border-border/70 px-3 text-xs font-medium",
                          )}
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      ) : null}

                      {cert.proofUrl ? (
                        <a
                          href={cert.proofUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "sm" }),
                            "h-8 gap-1 rounded-full border border-border/70 px-3 text-xs font-medium",
                          )}
                        >
                          <span>LinkedIn Proof</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
