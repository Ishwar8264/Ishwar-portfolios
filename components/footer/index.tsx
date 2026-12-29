import Image from "next/image";

import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { navbarConfig } from "@/content/navigation";
import { resumeHref } from "@/content/profile";
import type { ContactData, ProfileData } from "@/types/portfolio";

type FooterProps = {
  profile: ProfileData;
  contact: ContactData;
};

export default function FooterSection({ profile, contact }: FooterProps) {
  return (
    <footer className="border-t border-border/80 bg-card/40">
      <div className="mx-auto w-[min(1200px,94%)] py-8 sm:py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm space-y-2.5">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-foreground"
            >
              <Image
                src="/images/profile/ishwar-logo.png"
                alt="Ishwar logo"
                width={24}
                height={24}
                className="size-6 rounded-md object-contain"
              />
              <span>{profile.name}</span>
            </a>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {profile.role} in {profile.location} — building scalable Next.js,
              React, and TypeScript products.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-xs">
            <div className="space-y-2.5">
              <p className="font-semibold uppercase tracking-[0.14em] text-foreground">
                Sections
              </p>
              <ul className="space-y-1.5 text-muted-foreground">
                {navbarConfig.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold uppercase tracking-[0.14em] text-foreground">
                Resources &amp; Index
              </p>
              <ul className="space-y-1.5 text-muted-foreground">
                <li>
                  <a
                    href={resumeHref}
                    download
                    className="transition-colors hover:text-foreground"
                  >
                    Resume (PDF)
                  </a>
                </li>
                <li>
                  <a
                    href="/llms.txt"
                    className="transition-colors hover:text-foreground"
                  >
                    AI Profile (/llms.txt)
                  </a>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="transition-colors hover:text-foreground"
                  >
                    Sitemap (/sitemap.xml)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-border/65 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; 2027 {profile.name}. Built with Next.js, TypeScript &amp;
            Tailwind CSS.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border/75 bg-background text-muted-foreground transition-colors hover:text-foreground"
            >
              <GithubIcon className="size-3.5" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border/75 bg-background text-muted-foreground transition-colors hover:text-foreground"
            >
              <LinkedinIcon className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
