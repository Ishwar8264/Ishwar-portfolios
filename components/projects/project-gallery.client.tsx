"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

import {
  ChevronLeftStrokeIcon,
  ChevronRightStrokeIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GlobeIcon,
  PhotoImageIcon,
} from "@/components/icons/pika";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ProjectGalleryItem } from "@/types/portfolio";

const OPEN_GALLERY_EVENT = "portfolio:open-project-gallery";

type OpenGalleryDetail = {
  slug: string;
  index?: number;
};

export function ProjectGalleryTriggerButton({
  slug,
  count,
}: {
  slug: string;
  count: number;
}) {
  const handleClick = () => {
    window.dispatchEvent(
      new CustomEvent<OpenGalleryDetail>(OPEN_GALLERY_EVENT, {
        detail: { slug },
      }),
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-foreground/15 bg-background/85 px-3.5 text-xs font-semibold text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none dark:border-white/16"
    >
      <PhotoImageIcon className="size-3.5 text-cyan-500 dark:text-cyan-400" />
      <span>View {count} Screens</span>
    </button>
  );
}

type ProjectGalleryProps = {
  slug: string;
  projectTitle: string;
  liveUrl: string;
  images: ProjectGalleryItem[];
};

function formatDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectGalleryShowcase({
  slug,
  projectTitle,
  liveUrl,
  images,
}: ProjectGalleryProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = images.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeImage = images[safeIndex];
  const domain = formatDomain(liveUrl);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const onExternalOpen = (event: Event) => {
      const custom = event as CustomEvent<OpenGalleryDetail>;
      if (custom.detail?.slug !== slug) return;
      if (typeof custom.detail.index === "number") {
        setActiveIndex(custom.detail.index);
      }
      setOpen(true);
    };
    window.addEventListener(OPEN_GALLERY_EVENT, onExternalOpen);
    return () => window.removeEventListener(OPEN_GALLERY_EVENT, onExternalOpen);
  }, [slug]);

  useEffect(() => {
    if (!open || total <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, total, goPrev, goNext]);

  if (total === 0 || !activeImage) {
    return null;
  }

  const openGalleryAt = (index: number) => {
    setActiveIndex(index);
    setOpen(true);
  };

  return (
    <>
      <div className="flex h-full flex-col gap-2.5">
        {/* Left Browser Frame — Stretches Cleanly so Top & Bottom Stay Flush with Right Column */}
        <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-foreground/15 bg-[#08090f] shadow-[0_16px_40px_-22px_rgba(0,0,0,0.68)] dark:border-white/16">
          {/* Centered 3-Col Browser Header */}
          <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-white/10 bg-slate-900/95 px-3 py-1.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-rose-500/85" />
              <span className="size-2.5 rounded-full bg-amber-400/85" />
              <span className="size-2.5 rounded-full bg-emerald-500/85" />
            </div>

            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-slate-950/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <GlobeIcon className="size-2.5 text-emerald-400" />
              <span>{domain}</span>
              <ExternalLinkSquareDuoStrokeIcon className="size-2.5 text-slate-400" />
            </a>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => openGalleryAt(safeIndex)}
                className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/20"
              >
                <PhotoImageIcon className="size-2.5" />
                <span>
                  {safeIndex + 1}/{total}
                </span>
              </button>
            </div>
          </div>

          {/* Locked-Height Stage (position:absolute Image = 0px layout shift on image switch) */}
          <button
            type="button"
            onClick={() => openGalleryAt(safeIndex)}
            aria-label={`Open ${projectTitle} — ${activeImage.title} in dialog`}
            className="group/stage relative block h-[230px] w-full overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.08),rgba(7,8,13,1)_78%)] text-left focus-visible:outline-none sm:h-[265px] md:h-auto md:min-h-[245px] md:flex-1"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="(max-width: 768px) 92vw, 46vw"
              className="object-contain object-center p-2 transition-transform duration-500 ease-out group-hover/stage:scale-[1.015]"
            />
          </button>

          {/* Dedicated Separated Footer Caption Bar */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-white/10 bg-slate-900/95 px-3 py-1.5">
            <p className="min-w-0 truncate text-xs font-medium text-slate-200">
              <span className="mr-1.5 font-mono text-[11px] font-semibold text-cyan-400">
                0{safeIndex + 1}.
              </span>
              {activeImage.title}
            </p>

            <button
              type="button"
              onClick={() => openGalleryAt(safeIndex)}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/16 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-slate-100 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/15 hover:text-cyan-200"
            >
              <PhotoImageIcon className="size-3 text-cyan-400" />
              <span>Open Gallery</span>
            </button>
          </div>
        </div>

        {/* 5-Thumbnail Filmstrip — Tightly Docked Under Browser Frame & Flush at Bottom */}
        <div className="grid shrink-0 grid-cols-5 gap-1.5">
          {images.map((img, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={img.src}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => openGalleryAt(idx)}
                title={img.title}
                aria-label={`Preview ${img.title}`}
                className={cn(
                  "group/thumb flex flex-col overflow-hidden rounded-xl border p-1 text-left transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none",
                  isActive
                    ? "border-cyan-400/80 bg-cyan-500/12 shadow-[0_0_14px_-3px_rgba(56,189,248,0.48)]"
                    : "border-foreground/13 bg-background/65 opacity-75 hover:border-foreground/30 hover:opacity-100 dark:border-white/14",
                )}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-[#07080d]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="105px"
                    className="object-cover object-top transition-transform duration-300 group-hover/thumb:scale-105"
                  />
                </div>
                <p
                  className={cn(
                    "mt-1 w-full truncate text-center font-mono text-[9.5px] font-medium",
                    isActive
                      ? "text-cyan-600 dark:text-cyan-300"
                      : "text-muted-foreground group-hover/thumb:text-foreground",
                  )}
                >
                  {img.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* High-Resolution Interactive Lightbox Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showClose={false}
          className="max-w-5xl overflow-hidden border border-white/16 bg-slate-950/98 p-0 text-slate-100 shadow-[0_32px_120px_-30px_rgba(0,0,0,0.9)] sm:max-w-5xl"
        >
          <div className="flex flex-col">
            {/* Dialog Header: Left Info + Pinned Top-Right Live Link & Close Button */}
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-b border-white/12 px-4 py-3.5 sm:gap-5 sm:px-6">
              <DialogHeader className="min-w-0 gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
                    {projectTitle} · {String(safeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                  <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">
                    Use ← / → keys to navigate
                  </span>
                </div>
                <DialogTitle className="truncate text-base font-bold text-white sm:text-xl">
                  {activeImage.title}
                </DialogTitle>
                <DialogDescription className="line-clamp-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {activeImage.caption}
                </DialogDescription>
              </DialogHeader>

              {/* Strictly Pinned Top-Right Actions */}
              <div className="flex shrink-0 items-center gap-2 self-start">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/12 px-3 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-400/75 hover:bg-emerald-500/20"
                >
                  <GlobeIcon className="size-3.5" />
                  <span>{domain}</span>
                  <ExternalLinkSquareDuoStrokeIcon className="size-3" />
                </a>

                <DialogClose
                  aria-label="Close gallery dialog"
                  className="inline-flex h-8 w-auto items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.07] px-3 text-xs font-semibold text-slate-100 transition-colors hover:border-rose-400/55 hover:bg-rose-500/15 hover:text-white"
                >
                  <X className="size-3.5" />
                  <span>Close</span>
                </DialogClose>
              </div>
            </div>

            {/* Locked-Height Dialog Stage — Zero Resize Jump When Navigating 01..05 */}
            <div className="relative flex h-[48vh] max-h-[540px] min-h-[260px] items-center justify-center bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent_70%)] px-12 py-3.5 sm:h-[56vh] sm:px-16">
              {total > 1 ? (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screenshot"
                  className="absolute left-2.5 z-20 inline-flex size-9 items-center justify-center rounded-full border border-white/18 bg-slate-900/90 text-white shadow-lg backdrop-blur-md transition-all hover:border-cyan-400/60 hover:bg-slate-800 active:scale-95 sm:left-4 sm:size-10"
                >
                  <ChevronLeftStrokeIcon className="size-5" />
                </button>
              ) : null}

              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/14 bg-[#07080d]/95 shadow-2xl">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="90vw"
                  priority
                  className="object-contain object-center p-2"
                />
              </div>

              {total > 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screenshot"
                  className="absolute right-2.5 z-20 inline-flex size-9 items-center justify-center rounded-full border border-white/18 bg-slate-900/90 text-white shadow-lg backdrop-blur-md transition-all hover:border-cyan-400/60 hover:bg-slate-800 active:scale-95 sm:right-4 sm:size-10"
                >
                  <ChevronRightStrokeIcon className="size-5" />
                </button>
              ) : null}
            </div>

            <div className="border-t border-white/12 bg-slate-950/95 px-4 py-3 sm:px-6">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {images.map((img, idx) => {
                  const selected = idx === safeIndex;
                  return (
                    <button
                      key={`dlg-${img.src}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border p-1.5 text-left transition-all",
                        selected
                          ? "border-cyan-400/75 bg-cyan-500/14 text-white shadow-[0_0_18px_-6px_rgba(56,189,248,0.55)]"
                          : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200",
                      )}
                    >
                      <Image
                        src={img.src}
                        alt=""
                        width={120}
                        height={76}
                        className="h-9 w-14 shrink-0 rounded-md border border-white/10 object-cover object-top"
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] text-cyan-300/90">
                          0{idx + 1}
                        </p>
                        <p className="truncate text-xs font-medium">
                          {img.label}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
