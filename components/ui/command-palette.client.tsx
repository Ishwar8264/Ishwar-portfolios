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
import {
  Home,
  User,
  BriefcaseBusiness,
  Award,
  Wrench,
  FolderGit2,
  Mail,
  FileDown,
  MessageCircle,
  Search,
  CornerDownLeft,
  ArrowUp,
  ArrowDown,
  Copy,
  Check,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";
import { navbarConfig } from "@/content/navigation";
import { contactData, resumeHref } from "@/content/profile";

type PaletteItem = {
  id: string;
  label: string;
  hint?: string;
  group: "Navigate" | "Quick Actions" | "Connect";
  href?: string;
  action?: "copy-email";
  external?: boolean;
  download?: boolean;
  icon: ComponentType<{ className?: string }>;
  keywords?: string[];
};

const ALL_ITEMS: PaletteItem[] = [
  {
    id: "nav-home",
    label: "Home",
    hint: "Overview & availability",
    group: "Navigate",
    href: "#home",
    icon: Home,
    keywords: ["top", "hero", "start", "intro"],
  },
  {
    id: "nav-experience",
    label: "Experience",
    hint: "Riverhead Software & Recon Aesthetics",
    group: "Navigate",
    href: "#experience",
    icon: BriefcaseBusiness,
    keywords: ["work", "job", "employment", "career", "riverhead", "recon"],
  },
  {
    id: "nav-projects",
    label: "Featured Work",
    hint: "Klakar, DiziVizi & Nikharta Roop live platforms",
    group: "Navigate",
    href: "#projects",
    icon: FolderGit2,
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
    hint: "Next.js, TypeScript, Zustand, shadcn/ui, RBAC",
    group: "Navigate",
    href: "#skills",
    icon: Wrench,
    keywords: ["tech", "stack", "tools", "zustand", "react", "nextjs"],
  },
  {
    id: "nav-about",
    label: "About & Education",
    hint: "Engineering background & B.Tech CSE",
    group: "Navigate",
    href: "#about",
    icon: User,
    keywords: ["bio", "profile", "story", "education", "college"],
  },
  {
    id: "nav-github",
    label: "GitHub Activity",
    hint: "Live repositories & language breakdown",
    group: "Navigate",
    href: "#github",
    icon: GithubIcon,
    keywords: ["code", "repos", "commits", "stats"],
  },
  {
    id: "nav-certifications",
    label: "Certifications",
    hint: "HackerRank React, Anthropic AI & Ducat MERN",
    group: "Navigate",
    href: "#certifications",
    icon: Award,
    keywords: ["certs", "credentials", "hackerrank", "anthropic"],
  },
  {
    id: "nav-contact",
    label: "Contact",
    hint: "Direct email, LinkedIn & WhatsApp",
    group: "Navigate",
    href: "#contact",
    icon: Mail,
    keywords: ["email", "whatsapp", "hire", "reach"],
  },
  {
    id: "quick-copy-email",
    label: "Copy Email Address",
    hint: contactData.email,
    group: "Quick Actions",
    action: "copy-email",
    icon: Copy,
    keywords: ["copy", "email", "clipboard", "gmail"],
  },
  {
    id: "quick-resume",
    label: "Download Resume",
    hint: "PDF · Updated for 2027",
    group: "Quick Actions",
    href: resumeHref,
    download: true,
    icon: FileDown,
    keywords: ["cv", "pdf", "download", "resume"],
  },
  {
    id: "quick-github",
    label: "Open GitHub Profile",
    hint: "github.com/Ishwar8264",
    group: "Quick Actions",
    href: contactData.github,
    external: true,
    icon: GithubIcon,
    keywords: ["repos", "code", "external"],
  },
  {
    id: "quick-linkedin",
    label: "Open LinkedIn Profile",
    hint: "linkedin.com/in/ishwarsahani",
    group: "Quick Actions",
    href: contactData.linkedin,
    external: true,
    icon: LinkedinIcon,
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
    icon: Mail,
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
          icon: MessageCircle,
          keywords: ["chat", "message", "fast"],
        } satisfies PaletteItem,
      ]
    : []),
];

const GROUP_ORDER: PaletteItem["group"][] = [
  "Navigate",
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

  const handleSelect = useCallback((item: PaletteItem) => {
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
  }, [router]);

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
    const map = new Map<PaletteItem["group"], PaletteItem[]>();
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
        aria-label="Open command palette"
        className="inline-flex h-8 items-center gap-2 rounded-full border border-border/75 bg-card/75 px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Search className="size-3.5" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded border border-border/70 bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[14vh] sm:pt-[16vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
          >
            <div
              className="absolute inset-0 bg-slate-950/55 backdrop-blur-xs"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
              initial={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.98, y: -6 }
              }
              animate={
                shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.98, y: -6 }
              }
              transition={{ duration: 0.16, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2.5 border-b border-border/75 px-4">
                <Search className="size-4 text-muted-foreground" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Jump to section, copy email, download resume..."
                  className="h-12 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
                  aria-label="Search command palette"
                  autoComplete="off"
                  spellCheck={false}
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-7 items-center justify-center rounded-md border border-border/70 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Close command palette"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <div
                ref={listRef}
                className="max-h-[55vh] overflow-y-auto p-2"
                role="listbox"
                aria-label="Available actions"
              >
                {grouped.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <p className="text-sm font-medium text-foreground">
                      No results found
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Try &quot;klakar&quot;, &quot;dizivizi&quot;, &quot;resume&quot;, or &quot;copy email&quot;.
                    </p>
                  </div>
                ) : (
                  grouped.map(({ group, items }) => (
                    <div key={group} className="mb-1.5 last:mb-0">
                      <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {group}
                      </p>
                      {items.map((item) => {
                        const isCopied = copiedId === item.id;
                        const Icon = isCopied ? Check : item.icon;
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
                              "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors",
                              active
                                ? "bg-muted text-foreground"
                                : "text-foreground/85 hover:bg-muted/60",
                            )}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={cn(
                                  "inline-flex size-8 items-center justify-center rounded-lg border transition-colors",
                                  isCopied
                                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-500"
                                    : active
                                      ? "border-border bg-background text-foreground"
                                      : "border-border/60 bg-background/60 text-muted-foreground",
                                )}
                              >
                                <Icon className="size-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-medium">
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
                              <CornerDownLeft className="size-3.5 shrink-0 text-muted-foreground" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border/75 px-4 py-2.5 text-[10px] text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <kbd className="inline-flex size-5 items-center justify-center rounded border border-border/70 bg-background">
                      <ArrowUp className="size-3" />
                    </kbd>
                    <kbd className="inline-flex size-5 items-center justify-center rounded border border-border/70 bg-background">
                      <ArrowDown className="size-3" />
                    </kbd>
                    navigate
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="inline-flex h-5 items-center justify-center rounded border border-border/70 bg-background px-1.5 text-[10px] font-medium">
                      ↵
                    </kbd>
                    select
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="inline-flex h-5 items-center justify-center rounded border border-border/70 bg-background px-1.5 text-[10px] font-medium">
                      esc
                    </kbd>
                    close
                  </span>
                </div>
                <span className="hidden sm:inline">{navbarConfig.brand.name}</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
