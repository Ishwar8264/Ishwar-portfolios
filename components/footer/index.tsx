import Image from "next/image";

import {
  EnvelopeIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GithubSolidIcon,
  LinkedinSolidIcon,
} from "@/components/icons/pika";
import { navbarConfig } from "@/content/navigation";
import { resumeHref } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import type { ContactData, ProfileData } from "@/types/portfolio";

type FooterProps = {
  profile: ProfileData;
  contact: ContactData;
};

export default function FooterSection({ profile, contact }: FooterProps) {
  return (
    <footer className="border-t border-border/80 bg-card/45 backdrop-blur-sm">
      <div className="mx-auto w-[min(1200px,94%)] py-9 sm:py-11">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Brand & Live Status */}
          <div className="max-w-sm space-y-3">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-foreground"
            >
              <Image
                src="/images/profile/ishwar-logo.png"
                alt="Ishwar Sahani logo"
                width={26}
                height={26}
                className="size-6.5 rounded-lg border border-foreground/15 object-contain dark:border-white/16"
              />
              <span>{profile.name}</span>
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                {profile.role}
              </span>
            </a>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {profile.role} based in Gurugram (Gurgaon / Noida / New Delhi —
              Delhi NCR) with roots in Darbhanga &amp; Patna, Bihar — building
              fast, scalable Next.js, React, TypeScript &amp; full-stack
              platforms across North India and remote teams.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/8 px-3 py-1 font-mono text-[10.5px] font-medium text-emerald-700 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span>{profile.availability}</span>
            </div>
          </div>

          {/* 3 Structured Footer Columns */}
          <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3 sm:gap-12">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground">
                Sections
              </p>
              <ul className="space-y-1.5 text-muted-foreground">
                {navbarConfig.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground">
                Live Platforms
              </p>
              <ul className="space-y-1.5 text-muted-foreground">
                {featuredProjects.map((project) => (
                  <li key={project.slug}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
                    >
                      <span>{project.title}</span>
                      <ExternalLinkSquareDuoStrokeIcon className="size-2.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground">
                Resources &amp; AI Index
              </p>
              <ul className="space-y-1.5 text-muted-foreground">
                <li>
                  <a
                    href={resumeHref}
                    download
                    className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
                  >
                    Resume (PDF)
                  </a>
                </li>
                <li>
                  <a
                    href="/llms.txt"
                    className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
                  >
                    AI Summary (/llms.txt)
                  </a>
                </li>
                <li>
                  <a
                    href="/llms-full.txt"
                    className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
                  >
                    AI Full Context (/llms-full.txt)
                  </a>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
                  >
                    Sitemap (/sitemap.xml)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Pills */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-border/65 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; 2027 {profile.name}. Built with Next.js 16, React 19,
            TypeScript 6 &amp; Tailwind CSS v4.
          </p>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email Ishwar Sahani"
              className="inline-flex size-8 items-center justify-center rounded-full border border-foreground/15 bg-background/85 text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:text-foreground dark:border-white/16"
            >
              <EnvelopeIcon className="size-3.5" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="inline-flex size-8 items-center justify-center rounded-full border border-foreground/15 bg-background/85 text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:text-foreground dark:border-white/16"
            >
              <GithubSolidIcon className="size-3.5" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="inline-flex size-8 items-center justify-center rounded-full border border-foreground/15 bg-background/85 text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:text-foreground dark:border-white/16"
            >
              <LinkedinSolidIcon className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
