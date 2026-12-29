"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, ScanSearch } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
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
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "h-8 gap-1.5 rounded-full px-3 text-xs font-medium",
        )}
      >
        <ScanSearch className="size-3.5" />
        <span>Preview Certificate</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showClose={false}
          className="max-w-4xl overflow-hidden border-border bg-card p-0 text-card-foreground"
        >
          <div className="flex flex-col">
            <div className="border-b border-border/75 px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <DialogHeader className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {certification.issuer}
                  </p>
                  <DialogTitle className="text-lg sm:text-xl">
                    {certification.title}
                  </DialogTitle>
                  <DialogDescription className="max-w-2xl text-xs sm:text-sm">
                    {certification.description}
                  </DialogDescription>
                </DialogHeader>

                <DialogFooter className="justify-start sm:justify-end">
                  {certification.credentialUrl ? (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(
                        buttonVariants({ variant: "default", size: "sm" }),
                        "h-8 gap-1.5 rounded-full px-3.5 text-xs",
                      )}
                    >
                      <ExternalLink className="size-3.5" />
                      <span>Verify Credential</span>
                    </a>
                  ) : null}
                  {certification.proofUrl ? (
                    <a
                      href={certification.proofUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "h-8 gap-1.5 rounded-full px-3.5 text-xs",
                      )}
                    >
                      <ExternalLink className="size-3.5" />
                      <span>LinkedIn Proof</span>
                    </a>
                  ) : null}
                  <DialogClose className="h-8 w-auto rounded-full px-3.5 text-xs font-medium">
                    Close
                  </DialogClose>
                </DialogFooter>
              </div>
            </div>

            <div className="max-h-[76vh] overflow-auto bg-muted/50 p-4 sm:p-6">
              <div className="mx-auto flex items-center justify-center rounded-2xl border border-border/75 bg-background p-2">
                <Image
                  src={certification.imageSrc}
                  alt={
                    certification.imageAlt ??
                    `${certification.title} certificate preview`
                  }
                  width={1400}
                  height={1800}
                  sizes="(max-width: 1024px) 95vw, 860px"
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
