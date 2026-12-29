import {
  ArrowRightStrokeIcon,
  BriefcaseJobContrastIcon,
  DownloadBarDownDuoStrokeIcon,
  EnvelopeIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GithubSolidIcon,
  LinkedinSolidIcon,
  MapPinContrastIcon,
  PhoneIcon,
} from "@/components/icons/pika";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import CopyEmailButton from "@/components/ui/copy-email-button.client";
import { MagicCard } from "@/components/ui/magic-card";
import { resumeHref } from "@/content/profile";
import type { ContactData } from "@/types/portfolio";

type ContactSectionProps = {
  contact: ContactData;
};

function WhatsAppBrandSvg() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0 text-emerald-500 dark:text-emerald-400"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.55 2 2.1 6.45 2.1 11.94c0 1.75.46 3.46 1.33 4.97L2 22l5.23-1.37a9.9 9.9 0 0 0 4.81 1.23h.01c5.49 0 9.95-4.45 9.95-9.94a9.88 9.88 0 0 0-2.91-7.03A9.88 9.88 0 0 0 12.04 2Zm5.8 14.22c-.24.69-1.41 1.31-1.97 1.4-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.73-.64-3.04-1.31-5.03-4.38-5.18-4.58-.15-.2-1.24-1.65-1.24-3.14 0-1.5.78-2.23 1.06-2.54.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.68.52.25.61.86 2.09.93 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.79 1.3 1.69 2.1 1.16 1.04 2.14 1.36 2.44 1.51.31.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.41-.25.69-.15.28.1 1.79.85 2.1 1 .3.15.51.23.58.36.08.12.08.73-.17 1.42Z" />
    </svg>
  );
}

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
      badge: "Primary",
      value: "linkedin.com/in/ishwarsahani",
      href: contact.linkedin,
      icon: LinkedinSolidIcon,
      iconClass:
        "border-sky-500/30 bg-sky-500/10 text-[#0A66C2] dark:text-sky-400",
      external: true,
    },
    {
      label: "GitHub",
      badge: "Public Code",
      value: "github.com/Ishwar8264",
      href: contact.github,
      icon: GithubSolidIcon,
      iconClass:
        "border-foreground/15 bg-background/90 text-foreground dark:border-white/16",
      external: true,
    },
    {
      label: "Email",
      badge: "< 24h Reply",
      value: contact.email,
      href: mailtoUrl,
      icon: EnvelopeIcon,
      iconClass:
        "border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
      external: false,
    },
    {
      label: "Phone",
      badge: "IST · Direct",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s+/g, "")}`,
      icon: PhoneIcon,
      iconClass:
        "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      external: false,
    },
  ] as const;

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-12 sm:py-14"
    >
      {/* Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-10 left-[10%] h-[18rem] w-[28rem] rounded-full bg-cyan-500/8 blur-[120px]" />
        <div className="absolute right-[10%] bottom-6 h-[18rem] w-[28rem] rounded-full bg-purple-500/8 blur-[120px]" />
      </div>

      <div className="mx-auto w-[min(1200px,94%)]">
        <div className="grid gap-5 lg:grid-cols-[1.14fr_0.86fr] lg:items-stretch lg:gap-6">
          {/* LEFT: Primary Hiring CTA Card with BorderBeam */}
          <BlurFade inView delay={0.04} className="h-full">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-foreground/15 bg-card/85 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_18px_44px_-26px_rgba(56,189,248,0.28)] backdrop-blur-sm sm:p-7 dark:border-white/16">
              <BorderBeam
                size={150}
                duration={11}
                borderWidth={1.4}
                borderRadius={24}
                colorFrom="#38bdf8"
                colorTo="#a855f7"
              />

              <div className="space-y-4">
                {/* Eyebrow + Spinning Live Availability Pill */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    <EnvelopeIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
                    <span>Contact &amp; Hiring</span>
                  </div>

                  <div className="relative inline-flex overflow-hidden rounded-full p-px shadow-[0_0_18px_-5px_rgba(16,185,129,0.42)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(16,185,129,0.15)_0%,#34d399_38%,#38bdf8_58%,rgba(16,185,129,0.15)_100%)] motion-reduce:animate-none"
                    />
                    <span className="relative inline-flex items-center gap-1.5 rounded-full bg-background/92 px-2.5 py-0.5 backdrop-blur-md">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      <AnimatedShinyText
                        shimmerWidth={80}
                        className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300"
                      >
                        Available for Full-Time Roles
                      </AnimatedShinyText>
                    </span>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    Let&apos;s discuss{" "}
                    <AnimatedGradientText
                      speed={1.1}
                      colorFrom="#38bdf8"
                      colorTo="#a855f7"
                    >
                      Software Engineer opportunities.
                    </AnimatedGradientText>
                  </h2>

                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                    Open to full-time{" "}
                    <strong className="font-semibold text-foreground">
                      Software Engineer
                    </strong>{" "}
                    &amp;{" "}
                    <strong className="font-semibold text-foreground">
                      Forward Deployed Software Engineer (FDE / FDSE)
                    </strong>{" "}
                    roles across{" "}
                    <strong className="font-medium text-foreground/90">
                      Gurugram (Gurgaon), Noida, New Delhi &amp; Delhi NCR
                    </strong>
                    ,{" "}
                    <strong className="font-medium text-foreground/90">
                      Bihar (Patna &amp; Darbhanga), North India
                    </strong>
                    , and remote AI &amp; product startups.
                  </p>
                </div>

                {/* Precision Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {/* Primary CTA with 360° Spinning Conic Border */}
                  <a
                    href={mailtoUrl}
                    aria-label="Send email to Ishwar Sahani"
                    className="group/mail relative inline-flex h-10 shrink-0 overflow-hidden rounded-full p-[1.5px] shadow-[0_0_26px_-6px_rgba(56,189,248,0.5)] transition-all duration-200 hover:shadow-[0_0_32px_-4px_rgba(168,85,247,0.6)] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none active:translate-y-px"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[-1000%] animate-[spin_3.6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#22d3ee_0%,#818cf8_32%,#c084fc_52%,rgba(56,189,248,0.2)_76%,#22d3ee_100%)] motion-reduce:animate-none"
                    />
                    <span className="relative inline-flex h-full w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors group-hover/mail:bg-slate-900">
                      <EnvelopeIcon className="size-4 text-cyan-300" />
                      <span>Send an Email</span>
                      <ArrowRightStrokeIcon className="size-3.5 text-cyan-200 transition-transform duration-200 group-hover/mail:translate-x-0.5" />
                    </span>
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
                      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-foreground/15 bg-card/75 px-4 text-sm font-medium text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_2px_10px_-3px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-200 hover:-translate-y-px hover:border-emerald-400/55 hover:bg-emerald-500/[0.08] hover:text-foreground dark:border-white/16"
                    >
                      <WhatsAppBrandSvg />
                      <span>WhatsApp</span>
                    </a>
                  ) : null}

                  <a
                    href={resumeHref}
                    download
                    aria-label="Download Ishwar Sahani resume PDF"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-foreground/15 bg-card/75 px-4 text-sm font-medium text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_2px_10px_-3px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] hover:text-foreground dark:border-white/16"
                  >
                    <DownloadBarDownDuoStrokeIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>

              {/* Bottom 2 MagicCard Hiring Info Tiles */}
              <div className="mt-6 grid gap-3 border-t border-border/65 pt-4 sm:grid-cols-2">
                <MagicCard
                  gradientFrom="#10b981"
                  gradientTo="#38bdf8"
                  gradientSize={160}
                  gradientOpacity={0.12}
                  gradientColor="rgba(16, 185, 129, 0.14)"
                  className="rounded-2xl border border-foreground/13 bg-background/75 px-4 py-3 dark:border-white/14"
                >
                  <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <BriefcaseJobContrastIcon className="size-3.5 text-emerald-500 dark:text-emerald-400" />
                    <span>Target Roles</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold tracking-tight text-foreground">
                    Software Engineer · FDE
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Forward Deployed (FDSE) · Full-Stack · Product
                  </p>
                </MagicCard>

                <MagicCard
                  gradientFrom="#38bdf8"
                  gradientTo="#a855f7"
                  gradientSize={160}
                  gradientOpacity={0.12}
                  gradientColor="rgba(56, 189, 248, 0.14)"
                  className="rounded-2xl border border-foreground/13 bg-background/75 px-4 py-3 dark:border-white/14"
                >
                  <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <MapPinContrastIcon className="size-3.5 text-cyan-500 dark:text-cyan-400" />
                    <span>Regions &amp; Work Mode</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold tracking-tight text-foreground">
                    Gurugram · Noida · Delhi NCR
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Bihar (Patna / Darbhanga) · North India · Remote
                  </p>
                </MagicCard>
              </div>
            </article>
          </BlurFade>

          {/* RIGHT: Direct Channels Bento Card (Flush Height with Left) */}
          <BlurFade inView delay={0.08} className="h-full">
            <MagicCard
              gradientFrom="#38bdf8"
              gradientTo="#a855f7"
              gradientSize={220}
              gradientOpacity={0.1}
              gradientColor="rgba(56, 189, 248, 0.12)"
              className="h-full rounded-3xl border border-foreground/15 bg-card/85 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.13),0_16px_38px_-26px_rgba(56,189,248,0.22)] backdrop-blur-sm sm:p-7 dark:border-white/16"
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Direct Channels
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight text-foreground">
                    Connect on your preferred platform.
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-[0.85rem]">
                    Fastest response via Email or LinkedIn for interview
                    scheduling and technical discussions.
                  </p>
                </div>

                <div className="space-y-2.5">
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
                        className="group/chan flex items-center justify-between gap-3 rounded-2xl border border-foreground/13 bg-background/75 px-3.5 py-2.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/55 hover:bg-cyan-500/[0.06] dark:border-white/14"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`inline-flex size-9 shrink-0 items-center justify-center rounded-xl border ${channel.iconClass}`}
                          >
                            <Icon className="size-4" />
                          </span>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                {channel.label}
                              </p>
                              <span className="rounded-full border border-foreground/10 bg-card/80 px-1.5 py-px font-mono text-[9.5px] font-medium text-muted-foreground dark:border-white/12">
                                {channel.badge}
                              </span>
                            </div>
                            <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover/chan:text-cyan-600 dark:group-hover/chan:text-cyan-300">
                              {channel.value}
                            </p>
                          </div>
                        </div>

                        <ExternalLinkSquareDuoStrokeIcon className="size-4 shrink-0 text-muted-foreground/75 transition-transform duration-200 group-hover/chan:translate-x-0.5 group-hover/chan:-translate-y-0.5 group-hover/chan:text-cyan-400" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </MagicCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
