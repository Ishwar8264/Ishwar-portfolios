import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { BlurFade } from "@/components/ui/blur-fade";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { buttonVariants } from "@/components/ui/button-variants";
import CopyEmailButton from "@/components/ui/copy-email-button.client";
import { resumeHref } from "@/content/profile";
import { cn } from "@/lib/utils";
import type { ContactData } from "@/types/portfolio";

type ContactSectionProps = {
  contact: ContactData;
};

function buildWhatsAppUrl(number: string, message?: string) {
  const cleaned = number.replace(/[^\d]/g, "");
  const base = `https://wa.me/${cleaned}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

function buildMailtoUrl(email: string, subject?: string) {
  if (!subject) return `mailto:${email}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export default function ContactSection({ contact }: ContactSectionProps) {
  const whatsappUrl = contact.whatsapp
    ? buildWhatsAppUrl(
        contact.whatsapp,
        "Hi Ishwar, I reviewed your portfolio and would like to discuss a full-time Software Engineer opportunity.",
      )
    : null;

  const mailtoUrl = buildMailtoUrl(
    contact.email,
    "Software Engineer Opportunity — via Portfolio",
  );

  const directChannels = [
    {
      label: "LinkedIn",
      value: "linkedin.com/in/ishwarsahani",
      href: contact.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/Ishwar8264",
      href: contact.github,
      icon: GithubIcon,
      external: true,
    },
    {
      label: "Email",
      value: contact.email,
      href: mailtoUrl,
      icon: Mail,
      external: false,
    },
    {
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s+/g, "")}`,
      icon: Phone,
      external: false,
    },
  ] as const;

  return (
    <section id="contact" className="relative isolate py-12 sm:py-14">
      <div className="mx-auto w-[min(1200px,94%)]">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
          {/* Primary Hiring CTA Card */}
          <BlurFade inView delay={0.04}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card/85 p-6 shadow-xs sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Contact
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Let&apos;s discuss Software Engineer opportunities.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Open to full-time Software Engineer roles working with
                  Next.js, React, and TypeScript. Reach out directly with your
                  team details, role scope, and location.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={mailtoUrl}
                    aria-label="Send email to Ishwar Sahani"
                    className={cn(
                      buttonVariants({ variant: "default" }),
                      "h-10 gap-2 rounded-full px-5 text-sm font-semibold",
                    )}
                  >
                    <Mail className="size-4" />
                    <span>Send an Email</span>
                  </a>

                  <CopyEmailButton
                    email={contact.email}
                    label="Copy Email"
                    variant="outline"
                  />

                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="Chat with Ishwar Sahani on WhatsApp"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 gap-2 rounded-full px-4 text-sm font-medium",
                      )}
                    >
                      <MessageCircle className="size-4 text-emerald-600 dark:text-emerald-400" />
                      <span>WhatsApp</span>
                    </a>
                  ) : null}

                  <a
                    href={resumeHref}
                    download
                    aria-label="Download Ishwar Sahani resume PDF"
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "h-10 gap-2 rounded-full border border-border/75 px-4 text-sm font-medium",
                    )}
                  >
                    <FileDown className="size-4 text-muted-foreground" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 grid gap-3 border-t border-border/65 pt-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <BriefcaseBusiness className="size-3.5 text-emerald-500" />
                    <span>Role Preference</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    Software Engineer
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Full-time · Product &amp; Startup Teams
                  </p>
                </div>

                <div className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <MapPin className="size-3.5 text-primary" />
                    <span>Base &amp; Timezone</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    Gurugram, Haryana, India
                  </p>
                  <p className="text-xs text-muted-foreground">
                    NCR On-site · Hybrid · Remote (IST)
                  </p>
                </div>
              </div>
            </div>
          </BlurFade>

          {/* Direct Channels List */}
          <BlurFade inView delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card/80 p-6 sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Direct Channels
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                  Connect on your preferred platform.
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Fastest response via Email or LinkedIn for interview
                  scheduling and engineering discussions.
                </p>

                <div className="mt-5 space-y-2.5">
                  {directChannels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a
                        key={channel.label}
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={
                          channel.external ? "noreferrer noopener" : undefined
                        }
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background/70 px-4 py-3 transition-colors hover:border-border hover:bg-background"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/75 bg-card text-foreground">
                            <Icon className="size-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                              {channel.label}
                            </p>
                            <p className="truncate text-sm font-medium text-foreground">
                              {channel.value}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
