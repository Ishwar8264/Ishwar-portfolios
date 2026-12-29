"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import {
  BurgerMenuThreeDuoStrokeIcon,
  DownloadBarDownDuoStrokeIcon,
} from "@/components/icons/pika";
import ThemeSwitcher from "@/components/theme/theme-switcher.client";
import { cn } from "@/lib/utils";
import type { NavbarClassNames, NavbarConfig } from "@/types/navigation";

import NavLinks from "./nav-links.client";

type MobileNavbarProps = {
  config: NavbarConfig;
  classNames?: NavbarClassNames;
};

export default function MobileNavbar({ config, classNames }: MobileNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/15 bg-card/85 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-colors hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none dark:border-white/16"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X className="size-4" />
        ) : (
          <BurgerMenuThreeDuoStrokeIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
        )}
      </button>

      {typeof document !== "undefined" && open
        ? createPortal(
            <>
              {/* Backdrop */}
              <button
                type="button"
                aria-hidden="true"
                tabIndex={-1}
                className="fixed inset-0 z-[90] bg-slate-950/60 backdrop-blur-xs"
                onClick={() => setOpen(false)}
              />

              {/* Floating Specular Mobile Sheet */}
              <div
                className={cn(
                  "fixed inset-x-3.5 top-[4.8rem] z-[95] overflow-hidden rounded-3xl border border-foreground/16 bg-card/96 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl dark:border-white/18",
                  classNames?.mobilePanel,
                )}
              >
                <div className="mb-2.5 flex items-center justify-between rounded-2xl border border-emerald-500/25 bg-emerald-500/8 px-3 py-1.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    <span>Open to Full-Time Software Engineer Roles</span>
                  </span>
                </div>

                <nav className="grid gap-1" aria-label="Mobile Primary">
                  <NavLinks
                    links={config.links}
                    showActiveDot
                    itemClassName="justify-start rounded-2xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
                    activeClassName="border border-cyan-500/30 bg-cyan-500/10 font-semibold text-foreground"
                    onNavigate={() => setOpen(false)}
                  />
                </nav>

                <div className="mt-3 border-t border-border/70 pt-3">
                  <ThemeSwitcher fullWidth onThemeSelect={() => setOpen(false)} />
                </div>

                {config.cta ? (
                  <a
                    href={config.cta.href}
                    target={config.cta.external ? "_blank" : undefined}
                    rel={config.cta.external ? "noreferrer noopener" : undefined}
                    download={config.cta.download}
                    onClick={() => setOpen(false)}
                    className="relative mt-2.5 inline-flex h-10 w-full overflow-hidden rounded-full p-[1.5px] shadow-[0_0_22px_-6px_rgba(56,189,248,0.48)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[-1000%] animate-[spin_3.6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#22d3ee_0%,#818cf8_32%,#c084fc_52%,rgba(56,189,248,0.2)_76%,#22d3ee_100%)] motion-reduce:animate-none"
                    />
                    <span className="relative inline-flex h-full w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-4 text-xs font-semibold text-white">
                      <DownloadBarDownDuoStrokeIcon className="size-4 text-cyan-300" />
                      <span>Download {config.cta.label} PDF</span>
                    </span>
                  </a>
                ) : null}
              </div>
            </>,
            document.body,
          )
        : null}
    </div>
  );
}
