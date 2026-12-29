import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Layers,
  MapPin,
} from "lucide-react";

import { BlurFade } from "@/components/ui/blur-fade";
import type { ExperienceData } from "@/types/portfolio";

type ExperienceSectionProps = {
  experiences: ExperienceData[];
};

function isCurrentRole(item: ExperienceData) {
  return Boolean(item.current) || item.period.includes("Present");
}

export default function ExperienceSection({
  experiences,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative isolate border-b border-border/70 py-12 sm:py-14"
    >
      <div className="mx-auto w-[min(1200px,94%)]">
        <BlurFade inView delay={0.03} className="mb-8 max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Experience
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Production frontend engineering across startup product teams.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Full-time engineering roles owning Next.js and React application
            modules end-to-end — from design systems and RBAC authentication to
            production releases.
          </p>
        </BlurFade>

        <div className="space-y-8">
          {experiences.map((item, index) => {
            const current = isCurrentRole(item);

            return (
              <BlurFade
                key={`${item.company}-${item.period}`}
                inView
                delay={0.06 + index * 0.05}
              >
                <article className="grid gap-4 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
                  {/* Left Timeline Rail */}
                  <div className="flex flex-col gap-2 lg:pt-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {item.period}
                      </span>
                      {current ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
                          <span className="size-1.5 rounded-full bg-emerald-500" />
                          Current
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <Building2 className="size-4 shrink-0 text-muted-foreground" />
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <span>{item.company}</span>
                          <ArrowUpRight className="size-3.5 text-muted-foreground" />
                        </a>
                      ) : (
                        <span>{item.company}</span>
                      )}
                    </div>

                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="size-3.5 shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  {/* Right Engineering Card */}
                  <div className="rounded-3xl border border-border/80 bg-card/80 p-6 shadow-xs transition-colors hover:border-border sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                        {item.role}
                      </h3>
                      <span className="text-xs font-medium text-muted-foreground">
                        {item.company}
                      </span>
                    </div>

                    {item.summary ? (
                      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {item.summary}
                      </p>
                    ) : null}

                    {/* Nested Product Tracks (e.g., Klakar & DiziVizi under Riverhead Software) */}
                    {item.productTracks && item.productTracks.length > 0 ? (
                      <div className="mt-6 space-y-3">
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                          <Layers className="size-3.5" />
                          Key Product Tracks Shipped
                        </p>
                        <div className="grid gap-3.5 md:grid-cols-2">
                          {item.productTracks.map((track) => (
                            <div
                              key={track.name}
                              className="flex flex-col justify-between rounded-2xl border border-border/75 bg-background/70 p-4"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  {track.url ? (
                                    <a
                                      href={track.url}
                                      target="_blank"
                                      rel="noreferrer noopener"
                                      className="inline-flex items-center gap-1 text-base font-semibold text-foreground hover:text-primary"
                                    >
                                      <span>{track.name}</span>
                                      <ArrowUpRight className="size-4 text-muted-foreground" />
                                    </a>
                                  ) : (
                                    <span className="text-base font-semibold text-foreground">
                                      {track.name}
                                    </span>
                                  )}
                                  <span className="text-[11px] font-medium text-muted-foreground">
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
                                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
                                    >
                                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/70" />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="mt-3.5 flex flex-wrap gap-1.5 pt-2">
                                {track.stack.map((tech) => (
                                  <span
                                    key={`${track.name}-${tech}`}
                                    className="rounded-md border border-border/70 bg-card px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* Core Engineering Highlights */}
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 rounded-2xl border border-border/65 bg-background/50 p-3.5 text-sm leading-relaxed text-muted-foreground"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary/80" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.focusAreas && item.focusAreas.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                        {item.focusAreas.map((area) => (
                          <span
                            key={`${item.company}-${area}`}
                            className="rounded-full border border-border/75 bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground"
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
