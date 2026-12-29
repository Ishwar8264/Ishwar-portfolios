"use client";

import { useState, type ComponentType } from "react";
import { Monitor, Sunset, Trees, Waves } from "lucide-react";

import { MoonIcon, SunIcon } from "@/components/icons/pika";
import {
  defaultTheme,
  themeOptions,
  type AppTheme,
} from "@/content/themes";
import { cn } from "@/lib/utils";
import { useThemeStore } from "@/stores/theme-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ThemeSwitcherProps = {
  className?: string;
  fullWidth?: boolean;
  onThemeSelect?: (theme: AppTheme) => void;
};

const themeIcons: Record<AppTheme, ComponentType<{ className?: string }>> = {
  system: Monitor,
  light: SunIcon,
  dark: MoonIcon,
  sunset: Sunset,
  ocean: Waves,
  forest: Trees,
};

const themeSwatches: Record<AppTheme, string> = {
  system: "bg-linear-to-br from-slate-200 to-slate-800",
  light: "bg-amber-300",
  dark: "bg-indigo-400",
  sunset: "bg-rose-400",
  ocean: "bg-cyan-400",
  forest: "bg-emerald-400",
};

const themeLabelByValue = Object.fromEntries(
  themeOptions.map((option) => [option.value, option.label]),
) as Record<AppTheme, string>;

export default function ThemeSwitcher({
  className,
  fullWidth = false,
  onThemeSelect,
}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const theme = useThemeStore((state) => state.theme);
  const hydrated = useThemeStore((state) => state.hydrated);
  const setTheme = useThemeStore((state) => state.setTheme);

  const activeTheme = hydrated ? theme : defaultTheme;
  const ActiveThemeIcon = themeIcons[activeTheme];

  return (
    <div className={cn("relative", fullWidth && "w-full", className)}>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          className={cn(
            "inline-flex items-center rounded-full border border-foreground/15 bg-card/85 text-foreground/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.08] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none dark:border-white/16",
            fullWidth
              ? "h-9 w-full justify-between px-3.5 text-xs font-medium"
              : "size-9 justify-center p-0",
          )}
          aria-label={`Change theme (current: ${themeLabelByValue[activeTheme]})`}
          title={`Theme: ${themeLabelByValue[activeTheme]}`}
        >
          {fullWidth ? (
            <>
              <span className="inline-flex items-center gap-2">
                <ActiveThemeIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
                <span>Appearance</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/12 bg-background/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground dark:border-white/14">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 rounded-full",
                    themeSwatches[activeTheme],
                  )}
                />
                <span>{themeLabelByValue[activeTheme]}</span>
              </span>
            </>
          ) : (
            <ActiveThemeIcon className="size-4 text-foreground/85" />
          )}
        </DropdownMenuTrigger>

        <DropdownMenuContent
          sideOffset={10}
          align={fullWidth ? "start" : "end"}
          className="portfolio-nav-theme-content min-w-[10.5rem] rounded-2xl p-1.5"
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel className="portfolio-nav-theme-label px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              Theme Palette
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator className="portfolio-nav-theme-separator my-1" />
          <DropdownMenuRadioGroup
            value={activeTheme}
            onValueChange={(value) => {
              const nextTheme = value as AppTheme;
              setTheme(nextTheme);
              onThemeSelect?.(nextTheme);
              setOpen(false);
            }}
          >
            {themeOptions.map((option) => {
              const OptionIcon = themeIcons[option.value];

              return (
                <DropdownMenuRadioItem
                  key={option.value}
                  value={option.value}
                  className="portfolio-nav-theme-item rounded-xl py-1.5 text-xs font-medium"
                >
                  <span className="inline-flex w-full items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2">
                      <OptionIcon className="size-3.5 text-muted-foreground" />
                      <span>{option.label}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2 rounded-full ring-1 ring-white/25",
                        themeSwatches[option.value],
                      )}
                    />
                  </span>
                </DropdownMenuRadioItem>
              );
            })}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
