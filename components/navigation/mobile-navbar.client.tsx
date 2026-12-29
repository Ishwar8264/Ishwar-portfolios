"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import ThemeSwitcher from "@/components/theme/theme-switcher.client";
import { cn } from "@/lib/utils";
import type { NavbarClassNames, NavbarConfig } from "@/types/navigation";

import NavLinks from "./nav-links.client";

type MobileNavbarProps = {
  config: NavbarConfig;
  classNames?: NavbarClassNames;
};

function NavAnchor({
  href,
  label,
  external,
  download,
  className,
  onClick,
}: {
  href: string;
  label: string;
  external?: boolean;
  download?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      className={className}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      download={download}
      onClick={onClick}
    >
      {label}
    </a>
  );
}

export default function MobileNavbar({ config, classNames }: MobileNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        size="icon-sm"
        variant="outline"
        className="rounded-full border-border/80 bg-card/80"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X /> : <Menu />}
      </Button>

      <button
        type="button"
        aria-hidden
        className={cn(
          "fixed inset-0 z-40 bg-background/60 backdrop-blur-xs transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setOpen(false)}
      />

      <div
        className={cn(
          "fixed inset-x-4 top-[4.6rem] z-50 rounded-2xl border border-border/85 bg-card/98 p-3 shadow-xl backdrop-blur-md transition-all",
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0",
          classNames?.mobilePanel,
        )}
      >
        <nav className="grid gap-1" aria-label="Mobile Primary">
          <NavLinks
            links={config.links}
            itemClassName="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            activeClassName="bg-muted text-foreground font-semibold"
            onNavigate={() => setOpen(false)}
          />
        </nav>

        <div className="mt-3 border-t border-border/75 pt-3">
          <ThemeSwitcher
            fullWidth
            onThemeSelect={() => setOpen(false)}
          />
        </div>

        {config.cta ? (
          <NavAnchor
            href={config.cta.href}
            label={config.cta.label}
            external={config.cta.external}
            download={config.cta.download}
            onClick={() => setOpen(false)}
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "mt-3 h-9 w-full justify-center rounded-xl text-xs font-semibold",
            )}
          />
        ) : null}
      </div>
    </div>
  );
}
