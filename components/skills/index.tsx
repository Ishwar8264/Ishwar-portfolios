import { Code2, Gauge, Layers, Palette, ShieldCheck } from "lucide-react";

import { BlurFade } from "@/components/ui/blur-fade";
import type { SkillGroup } from "@/types/portfolio";

type SkillsSectionProps = {
  groups: SkillGroup[];
};

const GROUP_ICONS = [Code2, Layers, Palette, ShieldCheck, Gauge] as const;

export default function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="relative isolate border-b border-border/70 py-12 sm:py-14"
    >
      <div className="mx-auto w-[min(1200px,94%)]">
        <BlurFade inView delay={0.03} className="mb-8 max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Engineering Stack
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Modern frontend architecture, state management, and production tooling.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Organized around how I build real applications — strict TypeScript,
            accessible UI primitives, predictable client state, secure API
            workflows, and measurable web performance.
          </p>
        </BlurFade>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => {
            const Icon = GROUP_ICONS[index % GROUP_ICONS.length];
            const isWideLast =
              groups.length === 5 && index === 4
                ? "md:col-span-2 lg:col-span-1"
                : "";

            return (
              <BlurFade
                key={group.title}
                inView
                delay={0.05 + index * 0.04}
                className={isWideLast}
              >
                <article className="flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card/80 p-6 transition-colors hover:border-border">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex size-9 items-center justify-center rounded-xl border border-border/75 bg-background text-foreground">
                        <Icon className="size-4" />
                      </span>
                      <h3 className="text-base font-semibold tracking-tight text-foreground">
                        {group.title}
                      </h3>
                    </div>

                    {group.description ? (
                      <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                        {group.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border/75 bg-background/85 px-3 py-1 text-xs font-medium text-foreground/85"
                      >
                        {item}
                      </span>
                    ))}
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
