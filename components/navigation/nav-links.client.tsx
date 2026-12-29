"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import type { NavigationLink } from "@/types/navigation";

type NavLinksProps = {
  links: NavigationLink[];
  itemClassName?: string;
  activeClassName?: string;
  pillLayoutId?: string;
  showActiveDot?: boolean;
  onNavigate?: () => void;
};

type SectionEntry = {
  href: string;
  element: HTMLElement;
};

function isHashLink(link: NavigationLink) {
  return link.href.startsWith("#") && !link.external && !link.download;
}

function normalizeHash(value: string) {
  if (!value) return "";
  return value.startsWith("#") ? value : `#${value}`;
}

export default function NavLinks({
  links,
  itemClassName,
  activeClassName,
  pillLayoutId,
  showActiveDot = false,
  onNavigate,
}: NavLinksProps) {
  const shouldReduceMotion = useReducedMotion();
  const hashLinks = useMemo(() => links.filter(isHashLink), [links]);
  const [activeHref, setActiveHref] = useState<string>("#home");

  useEffect(() => {
    if (!hashLinks.length) {
      return;
    }

    // Track #home alongside nav links so Hero doesn't falsely highlight Experience
    const trackedHrefs = Array.from(
      new Set(["#home", ...hashLinks.map((link) => link.href)]),
    );
    const hrefSet = new Set(trackedHrefs);
    const inViewDistances = new Map<string, number>();

    const sections: SectionEntry[] = trackedHrefs
      .map((href) => ({
        href,
        element: document.getElementById(href.slice(1)),
      }))
      .filter((entry): entry is SectionEntry => entry.element !== null);

    if (!sections.length) {
      return;
    }

    const getTriggerLine = () => window.innerHeight * 0.38;

    const syncClosestInView = () => {
      if (window.scrollY < 120) {
        setActiveHref((prev) => (prev === "#home" ? prev : "#home"));
        return;
      }

      if (!inViewDistances.size) {
        return;
      }

      let nextHref = "#home";
      let minDistance = Number.POSITIVE_INFINITY;

      for (const [href, distance] of inViewDistances.entries()) {
        if (distance < minDistance) {
          minDistance = distance;
          nextHref = href;
        }
      }

      setActiveHref((prev) => (prev === nextHref ? prev : nextHref));
    };

    const syncByViewport = () => {
      if (window.scrollY < 120) {
        setActiveHref((prev) => (prev === "#home" ? prev : "#home"));
        return;
      }

      const triggerLine = getTriggerLine();

      for (const section of sections) {
        const rect = section.element.getBoundingClientRect();
        const isCrossing = rect.top <= triggerLine && rect.bottom >= triggerLine;

        if (isCrossing) {
          inViewDistances.set(section.href, Math.abs(rect.top - triggerLine));
        } else {
          inViewDistances.delete(section.href);
        }
      }

      syncClosestInView();
    };

    const syncHashState = () => {
      const currentHash = normalizeHash(window.location.hash);
      if (currentHash && hrefSet.has(currentHash)) {
        setActiveHref((prev) => (prev === currentHash ? prev : currentHash));
      } else {
        syncByViewport();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const triggerLine = getTriggerLine();

        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          const href = normalizeHash(target.id);
          if (!hrefSet.has(href)) continue;

          if (entry.isIntersecting) {
            inViewDistances.set(
              href,
              Math.abs(entry.boundingClientRect.top - triggerLine),
            );
          } else {
            inViewDistances.delete(href);
          }
        }

        syncClosestInView();
      },
      {
        root: null,
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section.element));

    syncByViewport();
    window.addEventListener("scroll", syncByViewport, { passive: true });
    window.addEventListener("hashchange", syncHashState);
    window.addEventListener("resize", syncByViewport);

    return () => {
      observer.disconnect();
      inViewDistances.clear();
      window.removeEventListener("scroll", syncByViewport);
      window.removeEventListener("hashchange", syncHashState);
      window.removeEventListener("resize", syncByViewport);
    };
  }, [hashLinks]);

  return (
    <>
      {links.map((link) => {
        const hashLink = isHashLink(link);
        const active = hashLink && link.href === activeHref;

        return (
          <a
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer noopener" : undefined}
            download={link.download}
            className={cn(
              "relative inline-flex items-center justify-center",
              itemClassName,
              active && activeClassName,
            )}
            aria-current={active ? "page" : undefined}
            onClick={() => {
              if (hashLink) {
                setActiveHref(link.href);
              }
              onNavigate?.();
            }}
          >
            {active && pillLayoutId ? (
              <motion.span
                layoutId={pillLayoutId}
                aria-hidden="true"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 34 }
                }
                className="pointer-events-none absolute inset-0 rounded-full border border-cyan-500/35 bg-cyan-500/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_0_16px_-6px_rgba(56,189,248,0.45)] dark:border-cyan-400/35 dark:bg-cyan-400/12"
              />
            ) : null}

            <span className="relative z-10 inline-flex items-center gap-1.5">
              {active && showActiveDot ? (
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(56,189,248,0.85)] dark:bg-cyan-400"
                />
              ) : null}
              <span>{link.label}</span>
            </span>
          </a>
        );
      })}
    </>
  );
}
