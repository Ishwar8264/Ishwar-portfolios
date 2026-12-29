"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

import {
  ExternalLinkSquareDuoStrokeIcon,
  LinkedinSolidIcon,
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
import type { CertificationData } from "@/types/portfolio";

type CertPreviewDialogProps = {
  certification: CertificationData;
};

export default function CertPreviewDialog({
  certification,
}: CertPreviewDialogProps) {
  const [open, setOpen] = useState(false);

  if (!certification.imageSrc) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-foreground/15 bg-background/85 px-3 text-xs font-semibold text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none dark:border-white/16"
      >
        <PhotoImageIcon className="size-3.5 text-cyan-500 dark:text-cyan-400" />
        <span>Preview Certificate</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showClose={false}
          className="max-w-4xl overflow-hidden border border-white/16 bg-slate-950/98 p-0 text-slate-100 shadow-[0_32px_120px_-30px_rgba(0,0,0,0.9)] sm:max-w-4xl"
        >
          <div className="flex flex-col">
            {/* Header: Left Metadata + Strictly Pinned Top-Right Actions */}
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-b border-white/12 px-4 py-3.5 sm:gap-5 sm:px-6">
              <DialogHeader className="min-w-0 gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
                    {certification.issuer}
                  </span>
                  {certification.issuedAt ? (
                    <span className="font-mono text-[11px] text-slate-400">
                      Issued {certification.issuedAt}
                    </span>
                  ) : null}
                </div>
                <DialogTitle className="truncate text-base font-bold text-white sm:text-xl">
                  {certification.title}
                </DialogTitle>
                <DialogDescription className="line-clamp-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {certification.description}
                </DialogDescription>
              </DialogHeader>

              {/* Strictly Pinned Top-Right Actions */}
              <div className="flex shrink-0 items-center gap-2 self-start">
                {certification.credentialUrl ? (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/12 px-3 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-400/75 hover:bg-emerald-500/20"
                  >
                    <span>Verify</span>
                    <ExternalLinkSquareDuoStrokeIcon className="size-3" />
                  </a>
                ) : null}

                {certification.proofUrl ? (
                  <a
                    href={certification.proofUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/12 px-3 text-xs font-semibold text-cyan-300 transition-colors hover:border-cyan-400/75 hover:bg-cyan-500/20"
                  >
                    <LinkedinSolidIcon className="size-3.5" />
                    <span className="hidden sm:inline">LinkedIn Proof</span>
                    <ExternalLinkSquareDuoStrokeIcon className="size-3" />
                  </a>
                ) : null}

                <DialogClose
                  aria-label="Close certificate preview"
                  className="inline-flex h-8 w-auto items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.07] px-3 text-xs font-semibold text-slate-100 transition-colors hover:border-rose-400/55 hover:bg-rose-500/15 hover:text-white"
                >
                  <X className="size-3.5" />
                  <span>Close</span>
                </DialogClose>
              </div>
            </div>

            {/* Studio Certificate Stage */}
            <div className="max-h-[72vh] overflow-auto bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent_70%)] p-4 sm:p-6">
              <div className="mx-auto flex items-center justify-center overflow-hidden rounded-2xl border border-white/14 bg-[#07080d]/95 p-2 shadow-2xl">
                <Image
                  src={certification.imageSrc}
                  alt={
                    certification.imageAlt ??
                    `${certification.title} certificate preview`
                  }
                  width={1400}
                  height={1000}
                  sizes="(max-width: 1024px) 94vw, 860px"
                  className="max-h-[64vh] w-auto max-w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
