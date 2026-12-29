import Image from "next/image";

import { buttonVariants } from "@/components/ui/button-variants";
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

function NavAnchor({
  href,
  label,
  external,
  download,
  className,
}: {
  href: string;
  label: string;
  external?: boolean;
  download?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      download={download}
      className={className}
    >
      {label}
    </a>
  );
}

export default function Navbar({ config, classNames }: NavbarProps) {
  const baseLinkClasses =
    "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground";
  const activeLinkClasses =
    "bg-muted text-foreground font-semibold";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40",
        classNames?.root,
      )}
    >
      <div
        className={cn(
          "mx-auto mt-3 flex w-[min(1200px,94%)] items-center rounded-2xl border border-border/80 bg-background/85 px-3 shadow-xs backdrop-blur-md md:px-4",
          classNames?.container,
        )}
      >
        <div className="flex h-14 w-full items-center justify-between gap-3">
          <a
            href={config.brand.href}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full border border-border/70 bg-card/80 px-3 py-1.5 text-sm font-semibold tracking-tight text-foreground transition-colors hover:bg-muted/60",
              classNames?.brand,
            )}
          >
            <Image
              src="/images/profile/ishwar-logo.png"
              alt="Ishwar logo"
              width={22}
              height={22}
              className="size-5 rounded-sm object-contain"
            />
            <span className="hidden sm:inline">{config.brand.name}</span>
            <span className="sm:hidden">
              {config.brand.shortName ?? config.brand.name}
            </span>
          </a>

          <nav
            className={cn(
              "hidden items-center gap-0.5 rounded-full border border-border/60 bg-card/60 px-1.5 py-1 md:flex lg:hidden",
              classNames?.tabletMenu,
            )}
            aria-label="Primary"
          >
            <NavLinks
              links={config.links}
              itemClassName={cn(baseLinkClasses, "px-2.5 py-1 text-xs")}
              activeClassName={activeLinkClasses}
            />
          </nav>

          <nav
            className={cn(
              "hidden items-center gap-1 rounded-full border border-border/60 bg-card/60 px-1.5 py-1 lg:flex",
              classNames?.desktopMenu,
            )}
            aria-label="Primary"
          >
            <NavLinks
              links={config.links}
              itemClassName={cn(baseLinkClasses, classNames?.link)}
              activeClassName={activeLinkClasses}
            />
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <CommandPalette />
            <ThemeSwitcher className="hidden md:block" />
            {config.cta ? (
              <NavAnchor
                href={config.cta.href}
                label={config.cta.label}
                external={config.cta.external}
                download={config.cta.download}
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "hidden h-8 rounded-full px-4 text-xs font-semibold lg:inline-flex",
                )}
              />
            ) : null}
            <MobileNavbar config={config} classNames={classNames} />
          </div>
        </div>
      </div>
    </header>
  );
}
