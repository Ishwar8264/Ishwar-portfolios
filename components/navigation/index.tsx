import Image from "next/image";

import { DownloadBarDownDuoStrokeIcon } from "@/components/icons/pika";
import ThemeSwitcher from "@/components/theme/theme-switcher.client";
import CommandPalette from "@/components/ui/command-palette.client";
import { cn } from "@/lib/utils";
import type { NavbarClassNames, NavbarConfig } from "@/types/navigation";

import MobileNavbar from "./mobile-navbar.client";
import NavLinks from "./nav-links.client";

type NavbarProps = {
  config: NavbarConfig;
  classNames?: NavbarClassNames;
};

export default function Navbar({ config, classNames }: NavbarProps) {
  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-40 pt-3",
        classNames?.root,
      )}
    >
      <div
        className={cn(
          "pointer-events-auto relative mx-auto flex h-14 w-[min(1200px,94%)] items-center justify-between gap-2 rounded-full border border-foreground/15 bg-background/85 px-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_16px_38px_-18px_rgba(0,0,0,0.52),0_0_28px_-14px_rgba(56,189,248,0.3)] backdrop-blur-xl dark:border-white/16",
          classNames?.container,
        )}
      >
        {/* Top Specular Hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-cyan-400/55 to-transparent"
        />

        {/* LEFT: Brand Pill (36px h-9 inside 56px h-14 = 10px clean margin all around) */}
        <a
          href={config.brand.href}
          className={cn(
            "group/brand inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-foreground/14 bg-card/85 px-3 text-sm font-bold tracking-tight text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-500/[0.06] dark:border-white/15",
            classNames?.brand,
          )}
        >
          <span className="relative inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-foreground/12 bg-background/90 dark:border-white/14">
            <Image
              src="/images/profile/ishwar-logo.png"
              alt="Ishwar Sahani logo"
              width={18}
              height={18}
              className="size-4 rounded-sm object-contain transition-transform duration-200 group-hover/brand:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full border border-card bg-emerald-500"
            />
          </span>

          <span className="whitespace-nowrap">
            {config.brand.shortName ?? "Ishwar"}
            <span className="hidden sm:inline"> Sahani</span>
          </span>
        </a>

        {/* CENTER: Clean Borderless Nav Track (Only Active Item Gets Spring Glass Pill) */}
        <nav
          className={cn(
            "hidden items-center gap-0.5 md:flex lg:gap-1",
            classNames?.desktopMenu,
          )}
          aria-label="Primary"
        >
          <NavLinks
            links={config.links}
            pillLayoutId="desktop-nav-active-pill"
            showActiveDot
            itemClassName={cn(
              "h-9 rounded-full px-3 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:bg-foreground/[0.05] hover:text-foreground lg:px-3.5 lg:text-[13px] dark:hover:bg-white/[0.05]",
              classNames?.link,
            )}
            activeClassName="font-semibold text-foreground hover:bg-transparent dark:hover:bg-transparent"
          />
        </nav>

        {/* RIGHT: Search ⌘K + 36x36 Theme Icon + Spinning Resume CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <CommandPalette />

          <ThemeSwitcher className="hidden md:block" />

          {config.cta ? (
            <a
              href={config.cta.href}
              target={config.cta.external ? "_blank" : undefined}
              rel={config.cta.external ? "noreferrer noopener" : undefined}
              download={config.cta.download}
              className="group/navcta relative hidden h-9 shrink-0 overflow-hidden rounded-full p-[1.5px] shadow-[0_0_22px_-6px_rgba(56,189,248,0.5)] transition-all duration-200 hover:shadow-[0_0_28px_-4px_rgba(168,85,247,0.6)] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none active:translate-y-px md:flex"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[-1000%] animate-[spin_3.6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#22d3ee_0%,#818cf8_32%,#c084fc_52%,rgba(56,189,248,0.2)_76%,#22d3ee_100%)] motion-reduce:animate-none"
              />
              <span className="relative inline-flex h-full w-full items-center justify-center gap-1.5 rounded-full bg-slate-950 px-3.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors group-hover/navcta:bg-slate-900">
                <DownloadBarDownDuoStrokeIcon className="size-3.5 text-cyan-300" />
                <span>{config.cta.label}</span>
              </span>
            </a>
          ) : null}

          <MobileNavbar config={config} classNames={classNames} />
        </div>
      </div>
    </header>
  );
}
