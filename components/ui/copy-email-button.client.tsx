"use client";

import { useState } from "react";

import {
  CheckTickCircleSolidIcon,
  CopyDuoStrokeIcon,
} from "@/components/icons/pika";
import { cn } from "@/lib/utils";

type CopyEmailButtonProps = {
  email: string;
  label?: string;
  variant?: "default" | "outline" | "secondary" | "ghost";
  className?: string;
};

export default function CopyEmailButton({
  email,
  label = "Copy Email",
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={copied ? "Email copied to clipboard" : `Copy email ${email}`}
      className={cn(
        "group/copy relative inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none active:translate-y-px",
        "focus-visible:ring-2 focus-visible:ring-ring/60",
        copied
          ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 shadow-[inset_0_1px_0_0_rgba(110,231,183,0.28),0_0_20px_-6px_rgba(16,185,129,0.4)] dark:border-emerald-400/50 dark:text-emerald-300"
          : "border-foreground/15 bg-card/75 text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_2px_10px_-3px_rgba(0,0,0,0.25)] backdrop-blur-md hover:border-indigo-400/55 hover:bg-indigo-500/[0.07] hover:text-foreground hover:shadow-[inset_0_1px_0_0_rgba(165,180,252,0.3),0_0_22px_-6px_rgba(99,102,241,0.42)] dark:border-white/16",
        className,
      )}
    >
      {copied ? (
        <>
          <CheckTickCircleSolidIcon className="size-4 text-emerald-500 dark:text-emerald-400" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <CopyDuoStrokeIcon className="size-4 text-indigo-500 transition-transform duration-200 group-hover/copy:scale-105 dark:text-indigo-400" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
