import Image from "next/image";
import { GraduationCap, MapPin } from "lucide-react";

import GithubStatsClient, {
  type GithubCachedPayload,
} from "@/components/about/github-stats.client";
import { BlurFade } from "@/components/ui/blur-fade";
import type { ProfileData } from "@/types/portfolio";

type AboutSectionProps = {
  profile: ProfileData;
  githubUrl: string;
  initialGithubData?: GithubCachedPayload | null;
};

function extractGithubUsername(profileUrl: string) {
  try {
    const parsedUrl = new URL(profileUrl);
    const [firstPathSegment] = parsedUrl.pathname
      .split("/")
      .filter((segment) => segment.length > 0);
    return firstPathSegment ?? "Ishwar8264";
  } catch {
    const [firstPathSegment] = profileUrl
      .replace("https://github.com/", "")
      .replace("http://github.com/", "")
      .split("/")
      .filter((segment) => segment.length > 0);
    return firstPathSegment ?? "Ishwar8264";
  }
}

export default function AboutSection({
  profile,
  githubUrl,
  initialGithubData = null,
}: AboutSectionProps) {
  const username = extractGithubUsername(githubUrl);
  const repositoriesUrl = `https://github.com/${username}?tab=repositories`;

  return (
    <section
      id="about"
      className="relative isolate border-b border-border/70 py-12 sm:py-14"
    >
      <div className="mx-auto w-[min(1200px,94%)]">
        <BlurFade inView delay={0.03} className="mb-8 max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            About &amp; Open Source
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Product-minded frontend engineering with clean code discipline.
          </h2>
        </BlurFade>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-8">
          {/* Left Column — Authentic Narrative + Education */}
          <div className="space-y-5">
            <BlurFade inView delay={0.05}>
              <article className="rounded-3xl border border-border/80 bg-card/80 p-6 sm:p-7">
                <div className="flex items-center gap-4 border-b border-border/65 pb-5">
                  <Image
                    src="/images/profile/img-1.webp"
                    alt={`${profile.name} portrait`}
                    width={160}
                    height={160}
                    sizes="64px"
                    className="size-15 shrink-0 rounded-2xl border border-border/75 object-cover object-center"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {profile.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {profile.role} · {profile.location}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                  {profile.aboutParagraphs.map((paragraph, idx) => (
                    <p key={`about-p-${idx}`}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </BlurFade>

            <BlurFade inView delay={0.09}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/80 bg-card/75 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <GraduationCap className="size-4 text-foreground/80" />
                    <span>Education</span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-foreground">
                    {profile.education}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {profile.educationInstitution}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {profile.educationPeriod}
                  </p>
                </div>

                <div className="rounded-2xl border border-border/80 bg-card/75 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <MapPin className="size-4 text-foreground/80" />
                    <span>Location &amp; Work Mode</span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-foreground">
                    {profile.location}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    On-site (NCR) · Hybrid · Remote
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    IST (UTC+05:30) · English &amp; Hindi
                  </p>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Right Column — Single Unified GitHub Bento Card */}
          <div id="github" className="min-w-0 scroll-mt-28">
            <BlurFade inView delay={0.07}>
              <GithubStatsClient
                username={username}
                profileUrl={githubUrl}
                repositoriesUrl={repositoriesUrl}
                initialData={initialGithubData}
              />
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
