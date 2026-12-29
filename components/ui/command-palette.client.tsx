"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  ArrowDownStrokeIcon,
  ArrowRightStrokeIcon,
  ArrowUpStrokeIcon,
  AwardMedalContrastIcon,
  BriefcaseJobContrastIcon,
  ChatIcon,
  CheckTickCircleSolidIcon,
  CodeDuoStrokeIcon,
  CopyDuoStrokeIcon,
  DownloadBarDownDuoStrokeIcon,
  EnvelopeIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GithubSolidIcon,
  GlobeIcon,
  HomeIcon,
  LinkedinSolidIcon,
  MapIcon,
  MultipleCrossCancelStrokeIcon,
  RocketShipDuoSolidIcon,
  SearchIcon,
  SparkleAi01ContrastIcon,
  UserIcon,
} from "@/components/icons/pika";
import { navbarConfig } from "@/content/navigation";
import { contactData, resumeHref } from "@/content/profile";
import { cn } from "@/lib/utils";

type PaletteGroup =
  | "Navigate"
  | "Live Platforms"
  | "Quick Actions"
  | "Connect";

type PaletteItem = {
  id: string;
  label: string;
  hint?: string;
  group: PaletteGroup;
  href?: string;
  action?: "copy-email";
  external?: boolean;
  download?: boolean;
  icon: ComponentType<{ className?: string }>;
  iconColor?: string;
  keywords?: string[];
};

const ALL_ITEMS: PaletteItem[] = [
  {
    id: "nav-home",
    label: "Home",
    hint: "Overview & availability",
    group: "Navigate",
    href: "#home",
    icon: HomeIcon,
    iconColor: "text-cyan-500 dark:text-cyan-400",
    keywords: ["top", "hero", "start", "intro"],
  },
  {
    id: "nav-experience",
    label: "Experience",
    hint: "Riverhead Software & Recon Aesthetics",
    group: "Navigate",
    href: "#experience",
    icon: BriefcaseJobContrastIcon,
    iconColor: "text-emerald-500 dark:text-emerald-400",
    keywords: ["work", "job", "employment", "career", "riverhead", "recon"],
  },
  {
    id: "nav-projects",
    label: "Featured Work",
    hint: "Klakar, DiziVizi & Nikharta Roop live platforms",
    group: "Navigate",
    href: "#projects",
    icon: RocketShipDuoSolidIcon,
    iconColor: "text-cyan-500 dark:text-cyan-400",
    keywords: [
      "work",
      "portfolio",
      "apps",
      "klakar",
      "dizivizi",
      "nikharta",
      "salon",
      "case study",
    ],
  },
  {
    id: "nav-skills",
    label: "Engineering Stack & Skills",
    hint: "Next.js, TypeScript, Zustand, Better Auth, Mapbox GL",
    group: "Navigate",
    href: "#skills",
    icon: CodeDuoStrokeIcon,
    iconColor: "text-indigo-500 dark:text-indigo-400",
    keywords: ["tech", "stack", "tools", "zustand", "react", "nextjs"],
  },
  {
    id: "nav-about",
    label: "About & Education",
    hint: "Engineering background & B.Tech CSE",
    group: "Navigate",
    href: "#about",
    icon: UserIcon,
    iconColor: "text-purple-500 dark:text-purple-400",
    keywords: ["bio", "profile", "story", "education", "college"],
  },
  {
    id: "nav-github",
    label: "GitHub Activity",
    hint: "Live repositories & language breakdown",
    group: "Navigate",
    href: "#github",
    icon: GithubSolidIcon,
    iconColor: "text-foreground",
    keywords: ["code", "repos", "commits", "stats"],
  },
  {
    id: "nav-certifications",
    label: "Certifications",
    hint: "Anthropic AI, HackerRank React & Ducat MERN",
    group: "Navigate",
    href: "#certifications",
    icon: AwardMedalContrastIcon,
    iconColor: "text-amber-500 dark:text-amber-400",
    keywords: ["certs", "credentials", "hackerrank", "anthropic"],
  },
  {
    id: "nav-contact",
    label: "Contact",
    hint: "Direct email, LinkedIn & WhatsApp",
    group: "Navigate",
    href: "#contact",
    icon: EnvelopeIcon,
    iconColor: "text-cyan-500 dark:text-cyan-400",
    keywords: ["email", "whatsapp", "hire", "reach"],
  },
  {
    id: "live-klakar",
    label: "Open Klakar",
    hint: "klakar.com · Creator Network across 42+ countries",
    group: "Live Platforms",
    href: "https://klakar.com/",
    external: true,
    icon: GlobeIcon,
    iconColor: "text-cyan-500 dark:text-cyan-400",
    keywords: ["klakar", "live", "creator", "artist"],
  },
  {
    id: "live-dizivizi",
    label: "Open DiziVizi",
    hint: "dizivizi.com · 3D Mapbox Atlas with 1.1M+ videos",
    group: "Live Platforms",
    href: "https://dizivizi.com/",
    external: true,
    icon: MapIcon,
    iconColor: "text-sky-500 dark:text-sky-400",
    keywords: ["dizivizi", "map", "mapbox", "video"],
  },
  {
    id: "live-nikharta",
    label: "Open Nikharta Roop",
    hint: "nikhartaroop.com · Full-Stack Salon Booking & Payments",
    group: "Live Platforms",
    href: "https://nikhartaroop.com/",
    external: true,
    icon: SparkleAi01ContrastIcon,
    iconColor: "text-purple-500 dark:text-purple-400",
    keywords: ["nikharta", "roop", "salon", "better auth", "payments"],
  },
  {
    id: "quick-copy-email",
    label: "Copy Email Address",
    hint: contactData.email,
    group: "Quick Actions",
    action: "copy-email",
    icon: CopyDuoStrokeIcon,
    iconColor: "text-indigo-500 dark:text-indigo-400",
    keywords: ["copy", "email", "clipboard", "gmail"],
  },
  {
    id: "quick-resume",
    label: "Download Resume",
    hint: "PDF · Updated Software Engineer Resume",
    group: "Quick Actions",
    href: resumeHref,
    download: true,
    icon: DownloadBarDownDuoStrokeIcon,
    iconColor: "text-cyan-500 dark:text-cyan-400",
    keywords: ["cv", "pdf", "download", "resume"],
  },
  {
    id: "quick-github",
    label: "Open GitHub Profile",
    hint: "github.com/Ishwar8264",
    group: "Quick Actions",
    href: contactData.github,
    external: true,
    icon: GithubSolidIcon,
    iconColor: "text-foreground",
    keywords: ["repos", "code", "external"],
  },
  {
    id: "quick-linkedin",
    label: "Open LinkedIn Profile",
    hint: "linkedin.com/in/ishwarsahani",
    group: "Quick Actions",
    href: contactData.linkedin,
    external: true,
    icon: LinkedinSolidIcon,
    iconColor: "text-[#0A66C2] dark:text-sky-400",
    keywords: ["professional", "network", "linkedin"],
  },
  {
    id: "connect-email",
    label: "Send an Email",
    hint: contactData.email,
    group: "Connect",
    href: `mailto:${contactData.email}?subject=${encodeURIComponent(
      "Software Engineer Opportunity — from your portfolio",
    )}`,
    icon: EnvelopeIcon,
    iconColor: "text-cyan-500 dark:text-cyan-400",
    keywords: ["contact", "send", "message"],
  },
  ...(contactData.whatsapp
    ? [
        {
          id: "connect-whatsapp",
          label: "Chat on WhatsApp",
          hint: "+91 82648 82518",
          group: "Connect" as const,
          href: `https://wa.me/${contactData.whatsapp.replace(
            /[^\d]/g,
            "",
          )}?text=${encodeURIComponent(
            "Hi Ishwar, I saw your portfolio and would like to discuss a full-time Software Engineer opportunity.",
          )}`,
          external: true,
          icon: ChatIcon,
          iconColor: "text-emerald-500 dark:text-emerald-400",
          keywords: ["chat", "message", "fast", "whatsapp"],
        } satisfies PaletteItem,
      ]
    : []),
];

const GROUP_ORDER: PaletteGroup[] = [
  "Navigate",
  "Live Platforms",
  "Quick Actions",
  "Connect",
];

function scrollToSection(href: string) {
  if (!href.startsWith("#")) {
    return false;
  }
  const element = document.getElementById(href.slice(1));
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }
  return false;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      const isModK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (isModK) {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
    const t = setTimeout(() => {
      setQuery("");
      setActiveIndex(0);
      setCopiedId(null);
    }, 0);
    return () => clearTimeout(t);
  }, [open]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ITEMS;
    return ALL_ITEMS.filter((item) => {
      const haystack = [
        item.label,
        item.hint ?? "",
        item.group,
        ...(item.keywords ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const safeActiveIndex = Math.min(
    activeIndex,
    Math.max(filteredItems.length - 1, 0),
  );

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-cmd-item-index="${safeActiveIndex}"]`,
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [safeActiveIndex, open]);

  const handleSelect = useCallback(
    (item: PaletteItem) => {
      if (item.action === "copy-email") {
        void navigator.clipboard.writeText(contactData.email).then(() => {
          setCopiedId(item.id);
          window.setTimeout(() => {
            setCopiedId(null);
            setOpen(false);
          }, 700);
        });
        return;
      }

      if (!item.href) return;

      const isHash = item.href.startsWith("#");
      if (isHash) {
        const ok = scrollToSection(item.href);
        if (!ok) {
          router.push(`/${item.href}`);
        }
      } else if (item.download || item.href.startsWith("mailto:")) {
        window.open(item.href, "_self");
      } else {
        window.open(item.href, "_blank", "noreferrer noopener");
      }
      setOpen(false);
    },
    [router],
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const max = Math.max(filteredItems.length, 1);
      setActiveIndex((i) => (i + 1) % max);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const max = Math.max(filteredItems.length, 1);
      setActiveIndex((i) => (i - 1 + max) % max);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filteredItems[safeActiveIndex];
      if (item) handleSelect(item);
    }
  };

  const grouped = useMemo(() => {
    const map = new Map<PaletteGroup, PaletteItem[]>();
    for (const item of filteredItems) {
      const arr = map.get(item.group) ?? [];
      arr.push(item);
      map.set(item.group, arr);
    }
    return GROUP_ORDER.filter((g) => map.has(g)).map((g) => ({
      group: g,
      items: map.get(g) ?? [],
    }));
  }, [filteredItems]);

  const flatIndexMap = useMemo(() => {
    let counter = 0;
    const m = new Map<string, number>();
    for (const group of grouped) {
      for (const item of group.items) {
        m.set(item.id, counter++);
      }
    }
    return m;
  }, [grouped]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette (Command K)"
        className="group/cmd inline-flex h-9 items-center gap-2 rounded-full border border-foreground/15 bg-card/85 px-3 text-xs font-medium text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.07] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none dark:border-white/16"
      >
        <SearchIcon className="size-3.5 text-cyan-500 transition-transform duration-200 group-hover/cmd:scale-105 dark:text-cyan-400" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded-full border border-foreground/12 bg-background/85 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground sm:inline dark:border-white/14">
          ⌘K
        </kbd>
      </button>

      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[12vh] sm:pt-[14vh]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
                >
                  <div
                    className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs"
                    onClick={() => setOpen(false)}
                    aria-hidden="true"
                  />

                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Command palette"
                    className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-foreground/16 bg-card/96 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_32px_90px_-24px_rgba(0,0,0,0.78)] backdrop-blur-xl dark:border-white/18"
                    initial={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, scale: 0.98, y: -6 }
                    }
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 1, scale: 1, y: 0 }
                    }
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, scale: 0.98, y: -6 }
                    }
                    transition={{ duration: 0.16, ease: "easeOut" }}
                  >
                    {/* Top Search Input Bar */}
                    <div className="flex items-center gap-2.5 border-b border-border/75 px-4">
                      <SearchIcon className="size-4 shrink-0 text-cyan-500 dark:text-cyan-400" />
                      <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => {
                          setQuery(e.target.value);
                          setActiveIndex(0);
                        }}
                        onKeyDown={handleKeyDown}
                        placeholder="Jump to section, open live platforms, copy email..."
                        className="h-12 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
                        aria-label="Search command palette"
                        autoComplete="off"
                        spellCheck={false}
                      />
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="inline-flex size-7 items-center justify-center rounded-full border border-foreground/14 bg-background/80 text-muted-foreground transition-colors hover:border-rose-400/50 hover:bg-rose-500/12 hover:text-foreground dark:border-white/15"
                        aria-label="Close command palette"
                      >
                        <MultipleCrossCancelStrokeIcon className="size-3.5" />
                      </button>
                    </div>

                    {/* Grouped Results List */}
                    <div
                      ref={listRef}
                      className="max-h-[56vh] overflow-y-auto p-2"
                      role="listbox"
                      aria-label="Available actions"
                    >
                      {grouped.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                          <p className="text-sm font-semibold text-foreground">
                            No matching commands
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Try &quot;klakar&quot;, &quot;dizivizi&quot;, &quot;nikharta&quot;, &quot;resume&quot;, or &quot;email&quot;.
                          </p>
                        </div>
                      ) : (
                        grouped.map(({ group, items }) => (
                          <div key={group} className="mb-2 last:mb-0">
                            <p className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                              {group}
                            </p>
                            {items.map((item) => {
                              const isCopied = copiedId === item.id;
                              const Icon = isCopied
                                ? CheckTickCircleSolidIcon
                                : item.icon;
                              const idx = flatIndexMap.get(item.id) ?? 0;
                              const active = idx === safeActiveIndex;

                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  data-cmd-item-index={idx}
                                  onMouseEnter={() => setActiveIndex(idx)}
                                  onClick={() => handleSelect(item)}
                                  role="option"
                                  aria-selected={active}
                                  className={cn(
                                    "flex w-full items-center justify-between gap-3 rounded-2xl border px-3 py-2 text-left transition-all duration-150",
                                    active
                                      ? "border-cyan-500/35 bg-cyan-500/10 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] dark:border-cyan-400/35 dark:bg-cyan-400/10"
                                      : "border-transparent text-foreground/88 hover:bg-muted/50",
                                  )}
                                >
                                  <div className="flex min-w-0 items-center gap-3">
                                    <span
                                      className={cn(
                                        "inline-flex size-9 shrink-0 items-center justify-center rounded-xl border transition-colors",
                                        isCopied
                                          ? "border-emerald-500/35 bg-emerald-500/12 text-emerald-500"
                                          : active
                                            ? "border-cyan-400/40 bg-background/95 shadow-xs"
                                            : "border-foreground/12 bg-background/70 dark:border-white/14",
                                        !isCopied && item.iconColor,
                                      )}
                                    >
                                      <Icon className="size-4" />
                                    </span>

                                    <div className="min-w-0">
                                      <p className="truncate text-sm font-semibold">
                                        {isCopied
                                          ? "Copied email to clipboard!"
                                          : item.label}
                                      </p>
                                      {item.hint ? (
                                        <p className="truncate text-[11px] text-muted-foreground">
                                          {item.hint}
                                        </p>
                                      ) : null}
                                    </div>
                                  </div>

                                  {active ? (
                                    item.external ? (
                                      <ExternalLinkSquareDuoStrokeIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
                                    ) : (
                                      <ArrowRightStrokeIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
                                    )
                                  ) : null}
                                </button>
                              );
                            })}
                          </div>
                        ))
                      )}
                    </div>

                    {/* Footer Keyboard Hints */}
                    <div className="flex items-center justify-between gap-3 border-t border-border/75 bg-background/50 px-4 py-2.5 text-[10px] text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <kbd className="inline-flex size-5 items-center justify-center rounded-md border border-foreground/14 bg-background dark:border-white/15">
                            <ArrowUpStrokeIcon className="size-3" />
                          </kbd>
                          <kbd className="inline-flex size-5 items-center justify-center rounded-md border border-foreground/14 bg-background dark:border-white/15">
                            <ArrowDownStrokeIcon className="size-3" />
                          </kbd>
                          <span>navigate</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <kbd className="inline-flex h-5 items-center justify-center rounded-md border border-foreground/14 bg-background px-1.5 font-mono text-[10px] font-semibold dark:border-white/15">
                            ↵
                          </kbd>
                          <span>select</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <kbd className="inline-flex h-5 items-center justify-center rounded-md border border-foreground/14 bg-background px-1.5 font-mono text-[10px] font-semibold dark:border-white/15">
                            esc
                          </kbd>
                          <span>close</span>
                        </span>
                      </div>
                      <span className="hidden font-mono text-[10px] font-medium sm:inline">
                        {navbarConfig.brand.name}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
