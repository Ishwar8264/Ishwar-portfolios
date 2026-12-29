import Image from "next/image";
import type React from "react";

import {
  CreditCardIcon,
  DatabaseIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GlobeIcon,
  LayerThreeContrastIcon,
  MapIcon,
  ShieldIcon,
} from "@/components/icons/pika";
import { cn } from "@/lib/utils";

type TechMeta = {
  label: string;
  href: string;
  renderIcon: () => React.ReactNode;
};

function NextjsSvg() {
  return (
    <svg
      viewBox="0 0 128 128"
      className="size-3.5 shrink-0 rounded-full ring-1 ring-white/25"
      aria-hidden="true"
    >
      <circle cx="64" cy="64" r="64" fill="#000000" />
      <path
        fill="url(#nextjs-grad-a)"
        d="M106.317 112.014 49.167 38.4H38.4v51.179h8.614v-40.24l52.54 67.884a64.216 64.216 0 0 0 6.763-5.209z"
      />
      <path fill="url(#nextjs-grad-b)" d="M81.778 38.4h8.533v51.2h-8.533z" />
      <defs>
        <linearGradient
          id="nextjs-grad-a"
          x1="109"
          x2="144.5"
          y1="116.5"
          y2="160.5"
          gradientTransform="scale(.71111)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="nextjs-grad-b"
          x1="121"
          x2="120.799"
          y1="54"
          y2="106.875"
          gradientTransform="scale(.71111)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ReactSvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <g fill="#61DAFB">
        <circle cx="64" cy="64" r="11.4" />
        <path d="M107.3 45.2c-2.2-.8-4.5-1.6-6.9-2.3.6-2.4 1.1-4.8 1.5-7.1 2.1-13.2-.2-22.5-6.6-26.1-1.9-1.1-4-1.6-6.4-1.6-7 0-15.9 5.2-24.9 13.9-9-8.7-17.9-13.9-24.9-13.9-2.4 0-4.5.5-6.4 1.6-6.4 3.7-8.7 13-6.6 26.1.4 2.3.9 4.7 1.5 7.1-2.4.7-4.7 1.4-6.9 2.3C8.2 50 1.4 56.6 1.4 64s6.9 14 19.3 18.8c2.2.8 4.5 1.6 6.9 2.3-.6 2.4-1.1 4.8-1.5 7.1-2.1 13.2.2 22.5 6.6 26.1 1.9 1.1 4 1.6 6.4 1.6 7.1 0 16-5.2 24.9-13.9 9 8.7 17.9 13.9 24.9 13.9 2.4 0 4.5-.5 6.4-1.6 6.4-3.7 8.7-13 6.6-26.1-.4-2.3-.9-4.7-1.5-7.1 2.4-.7 4.7-1.4 6.9-2.3 12.5-4.8 19.3-11.4 19.3-18.8s-6.8-14-19.3-18.8zM92.5 14.7c4.1 2.4 5.5 9.8 3.8 20.3-.3 2.1-.8 4.3-1.4 6.6-5.2-1.2-10.7-2-16.5-2.5-3.4-4.8-6.9-9.1-10.4-13 7.4-7.3 14.9-12.3 21-12.3 1.3 0 2.5.3 3.5.9zM81.3 74c-1.8 3.2-3.9 6.4-6.1 9.6-3.7.3-7.4.4-11.2.4-3.9 0-7.6-.1-11.2-.4-2.2-3.2-4.2-6.4-6-9.6-1.9-3.3-3.7-6.7-5.3-10 1.6-3.3 3.4-6.7 5.3-10 1.8-3.2 3.9-6.4 6.1-9.6 3.7-.3 7.4-.4 11.2-.4 3.9 0 7.6.1 11.2.4 2.2 3.2 4.2 6.4 6 9.6 1.9 3.3 3.7 6.7 5.3 10-1.7 3.3-3.4 6.6-5.3 10zm8.3-3.3c1.5 3.5 2.7 6.9 3.8 10.3-3.4.8-7 1.4-10.8 1.9 1.2-1.9 2.5-3.9 3.6-6 1.2-2.1 2.3-4.2 3.4-6.2zM64 97.8c-2.4-2.6-4.7-5.4-6.9-8.3 2.3.1 4.6.2 6.9.2 2.3 0 4.6-.1 6.9-.2-2.2 2.9-4.5 5.7-6.9 8.3zm-18.6-15c-3.8-.5-7.4-1.1-10.8-1.9 1.1-3.3 2.3-6.8 3.8-10.3 1.1 2 2.2 4.1 3.4 6.1 1.2 2.2 2.4 4.1 3.6 6.1zm-7-25.5c-1.5-3.5-2.7-6.9-3.8-10.3 3.4-.8 7-1.4 10.8-1.9-1.2 1.9-2.5 3.9-3.6 6-1.2 2.1-2.3 4.2-3.4 6.2zM64 30.2c2.4 2.6 4.7 5.4 6.9 8.3-2.3-.1-4.6-.2-6.9-.2-2.3 0-4.6.1-6.9.2 2.2-2.9 4.5-5.7 6.9-8.3zm22.2 21-3.6-6c3.8.5 7.4 1.1 10.8 1.9-1.1 3.3-2.3 6.8-3.8 10.3-1.1-2.1-2.2-4.2-3.4-6.2zM31.7 35c-1.7-10.5-.3-17.9 3.8-20.3 1-.6 2.2-.9 3.5-.9 6 0 13.5 4.9 21 12.3-3.5 3.8-7 8.2-10.4 13-5.8.5-11.3 1.4-16.5 2.5-.6-2.3-1-4.5-1.4-6.6zM7 64c0-4.7 5.7-9.7 15.7-13.4 2-.8 4.2-1.5 6.4-2.1 1.6 5 3.6 10.3 6 15.6-2.4 5.3-4.5 10.5-6 15.5C15.3 75.6 7 69.6 7 64zm28.5 49.3c-4.1-2.4-5.5-9.8-3.8-20.3.3-2.1.8-4.3 1.4-6.6 5.2 1.2 10.7 2 16.5 2.5 3.4 4.8 6.9 9.1 10.4 13-7.4 7.3-14.9 12.3-21 12.3-1.3 0-2.5-.3-3.5-.9zM96.3 93c1.7 10.5.3 17.9-3.8 20.3-1 .6-2.2.9-3.5.9-6 0-13.5-4.9-21-12.3 3.5-3.8 7-8.2 10.4-13 5.8-.5 11.3-1.4 16.5-2.5.6 2.3 1 4.5 1.4 6.6zm9-15.6c-2 .8-4.2 1.5-6.4 2.1-1.6-5-3.6-10.3-6-15.6 2.4-5.3 4.5-10.5 6-15.5 13.8 4 22.1 10 22.1 15.6 0 4.7-5.8 9.7-15.7 13.4z" />
      </g>
    </svg>
  );
}

function TypeScriptSvg() {
  return (
    <svg
      viewBox="0 0 128 128"
      className="size-3.5 shrink-0 rounded-[3px]"
      aria-hidden="true"
    >
      <path fill="#ffffff" d="M22.67 47h99.67v73.67H22.67z" />
      <path
        fill="#3178C6"
        d="M1.5 63.91v62.5h125v-125H1.5zm100.73-5a15.56 15.56 0 0 1 7.82 4.5 20.58 20.58 0 0 1 3 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 0 0-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 0 0 .54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 0 1-9.52-.1 23 23 0 0 1-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 0 1 1.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 0 0 4.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 0 0 .69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 0 1-3.43-6.25 25 25 0 0 1-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 0 1 9.49.26zm-29.34 5.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19 49.19 0 0 1 .12-5.17C29.08 59 39 59 51 59h21.83z"
      />
    </svg>
  );
}

function TailwindSvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        fill="#38BDF8"
        d="M64.004 25.602c-17.067 0-27.73 8.53-32 25.597 6.398-8.531 13.867-11.73 22.398-9.597 4.871 1.214 8.352 4.746 12.207 8.66C72.883 56.629 80.145 64 96.004 64c17.066 0 27.73-8.531 32-25.602-6.399 8.536-13.867 11.735-22.399 9.602-4.87-1.215-8.347-4.746-12.207-8.66-6.27-6.367-13.53-13.738-29.394-13.738zM32.004 64c-17.066 0-27.73 8.531-32 25.602C6.402 81.066 13.87 77.867 22.402 80c4.871 1.215 8.352 4.746 12.207 8.66 6.274 6.367 13.536 13.738 29.395 13.738 17.066 0 27.73-8.53 32-25.597-6.399 8.531-13.867 11.73-22.399 9.597-4.87-1.214-8.347-4.746-12.207-8.66C55.128 71.371 47.868 64 32.004 64z"
      />
    </svg>
  );
}

function ZustandIcon() {
  return (
    <Image
      src="/icons/zustand.webp"
      alt=""
      width={16}
      height={16}
      className="size-3.5 shrink-0 rounded-full object-contain"
    />
  );
}

function ShadcnSvg() {
  return (
    <svg
      viewBox="0 0 256 256"
      className="size-3.5 shrink-0 text-foreground"
      aria-hidden="true"
    >
      <line
        x1="208"
        y1="128"
        x2="128"
        y2="208"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="28"
      />
      <line
        x1="192"
        y1="40"
        x2="40"
        y2="192"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="28"
      />
    </svg>
  );
}

function FigmaSvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        fill="#0ACF83"
        d="M45.5 128c11.9 0 21.5-9.6 21.5-21.5V85H45.5C33.6 85 24 94.6 24 106.5S33.6 128 45.5 128z"
      />
      <path
        fill="#A259FF"
        d="M24 64C24 52.1 33.6 42.5 45.5 42.5H67v43H45.5C33.6 85.5 24 75.9 24 64z"
      />
      <path
        fill="#F24E1E"
        d="M24 21.5C24 9.6 33.6 0 45.5 0H67v43H45.5C33.6 43 24 33.4 24 21.5z"
      />
      <path
        fill="#FF7262"
        d="M67 0h21.5C100.4 0 110 9.6 110 21.5S100.4 43 88.5 43H67z"
      />
      <path
        fill="#1ABCFE"
        d="M110 64c0 11.9-9.6 21.5-21.5 21.5S67 75.9 67 64s9.6-21.5 21.5-21.5S110 52.1 110 64z"
      />
    </svg>
  );
}

function SwaggerSvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <circle cx="64" cy="64" r="61" fill="#85EA2D" />
      <text
        x="64"
        y="82"
        textAnchor="middle"
        fontSize="62"
        fontWeight="800"
        fontFamily="monospace"
        fill="#173647"
      >
        {"{}"}
      </text>
    </svg>
  );
}

function MapboxSvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <circle cx="64" cy="64" r="61" fill="#4264FB" />
      <path
        fill="#ffffff"
        d="M64 26c-19.9 0-36 15.6-36 34.8 0 8.5 3.3 16.6 9.3 22.8L64 108l26.7-24.4c6-6.2 9.3-14.3 9.3-22.8C100 41.6 83.9 26 64 26zm0 15.2 5.4 12.1 12.1 5.4-12.1 5.4L64 76.2l-5.4-12.1-12.1-5.4 12.1-5.4L64 41.2z"
      />
    </svg>
  );
}

function BetterAuthSvg() {
  return (
    <svg
      viewBox="0 0 128 128"
      className="size-3.5 shrink-0 rounded-[3px] ring-1 ring-white/20"
      aria-hidden="true"
    >
      <rect width="128" height="128" rx="24" fill="#09090B" />
      <path
        fill="#FFFFFF"
        d="M28 32h40v24H52v16h48v24H28V32zm48 0h24v24H76V32z"
      />
    </svg>
  );
}

function CloudinarySvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        fill="#3448C5"
        d="M98.9 53.6C95.4 36.7 80.5 24 62.6 24c-16.4 0-30.3 10.7-35.2 25.5C14.1 52.1 4 63.8 4 77.9 4 94 17 107 33.1 107h63.3C111.6 107 124 94.6 124 79.4c0-13.5-9.7-24.7-25.1-25.8z"
      />
      <path
        fill="#FFFFFF"
        d="M52 72v20h-9V72h-8l12.5-15L60 72h-8zm27 6v14h-8V78h-7l11-13 11 13h-7z"
      />
    </svg>
  );
}

const TECH_REGISTRY: Record<string, TechMeta> = {
  "next.js": {
    label: "Next.js",
    href: "https://nextjs.org",
    renderIcon: () => <NextjsSvg />,
  },
  "next.js app router": {
    label: "Next.js",
    href: "https://nextjs.org/docs/app",
    renderIcon: () => <NextjsSvg />,
  },
  "next.js (app router)": {
    label: "Next.js",
    href: "https://nextjs.org/docs/app",
    renderIcon: () => <NextjsSvg />,
  },
  "react.js": {
    label: "React.js",
    href: "https://react.dev",
    renderIcon: () => <ReactSvg />,
  },
  react: {
    label: "React",
    href: "https://react.dev",
    renderIcon: () => <ReactSvg />,
  },
  typescript: {
    label: "TypeScript",
    href: "https://www.typescriptlang.org",
    renderIcon: () => <TypeScriptSvg />,
  },
  "tailwind css": {
    label: "Tailwind CSS",
    href: "https://tailwindcss.com",
    renderIcon: () => <TailwindSvg />,
  },
  "tailwind css v4": {
    label: "Tailwind CSS v4",
    href: "https://tailwindcss.com",
    renderIcon: () => <TailwindSvg />,
  },
  zustand: {
    label: "Zustand",
    href: "https://zustand.docs.pmnd.rs",
    renderIcon: () => <ZustandIcon />,
  },
  "shadcn/ui": {
    label: "shadcn/ui",
    href: "https://ui.shadcn.com",
    renderIcon: () => <ShadcnSvg />,
  },
  figma: {
    label: "Figma",
    href: "https://www.figma.com",
    renderIcon: () => <FigmaSvg />,
  },
  "figma to code": {
    label: "Figma",
    href: "https://www.figma.com",
    renderIcon: () => <FigmaSvg />,
  },
  "swagger ui": {
    label: "Swagger UI",
    href: "https://swagger.io/tools/swagger-ui/",
    renderIcon: () => <SwaggerSvg />,
  },
  rbac: {
    label: "RBAC & Auth",
    href: "https://authjs.dev",
    renderIcon: () => (
      <ShieldIcon className="size-3.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
    ),
  },
  "rbac & auth": {
    label: "RBAC & Auth",
    href: "https://authjs.dev",
    renderIcon: () => (
      <ShieldIcon className="size-3.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
    ),
  },
  "rbac auth": {
    label: "RBAC & Auth",
    href: "https://authjs.dev",
    renderIcon: () => (
      <ShieldIcon className="size-3.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
    ),
  },
  "interactive maps": {
    label: "Interactive Maps",
    href: "https://www.mapbox.com/mapbox-gljs",
    renderIcon: () => (
      <MapIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
    ),
  },
  mapbox: {
    label: "Mapbox GL",
    href: "https://www.mapbox.com/mapbox-gljs",
    renderIcon: () => <MapboxSvg />,
  },
  "mapbox gl": {
    label: "Mapbox GL",
    href: "https://www.mapbox.com/mapbox-gljs",
    renderIcon: () => <MapboxSvg />,
  },
  "mapbox gl js": {
    label: "Mapbox GL",
    href: "https://www.mapbox.com/mapbox-gljs",
    renderIcon: () => <MapboxSvg />,
  },
  "better auth": {
    label: "Better Auth",
    href: "https://www.better-auth.com",
    renderIcon: () => <BetterAuthSvg />,
  },
  cloudinary: {
    label: "Cloudinary",
    href: "https://cloudinary.com",
    renderIcon: () => <CloudinarySvg />,
  },
  "database & apis": {
    label: "Database & APIs",
    href: "https://www.postgresql.org/docs/",
    renderIcon: () => (
      <DatabaseIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
    ),
  },
  "payment system": {
    label: "Payment System",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/Payment_Request_API",
    renderIcon: () => (
      <CreditCardIcon className="size-3.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
    ),
  },
  "rest apis": {
    label: "REST APIs",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
    renderIcon: () => (
      <GlobeIcon className="size-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
    ),
  },
  "rest api integration": {
    label: "REST APIs",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
    renderIcon: () => (
      <GlobeIcon className="size-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
    ),
  },
};

type TechBadgeProps = {
  name: string;
  className?: string;
};

export function TechBadge({ name, className }: TechBadgeProps) {
  const normalized = name.trim().toLowerCase();
  const meta = TECH_REGISTRY[normalized];

  if (!meta) {
    return (
      <span
        className={cn(
          "inline-flex h-7 items-center gap-1.5 rounded-full border border-foreground/13 bg-background/80 px-2.5 text-xs font-medium text-foreground/85 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] dark:border-white/14",
          className,
        )}
      >
        <LayerThreeContrastIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
        <span>{name}</span>
      </span>
    );
  }

  return (
    <a
      href={meta.href}
      target="_blank"
      rel="noreferrer noopener"
      title={`Open official ${meta.label} website`}
      className={cn(
        "group/tech inline-flex h-7 items-center gap-1.5 rounded-full border border-foreground/14 bg-background/85 px-2.5 text-xs font-medium text-foreground/88 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-y-px hover:border-cyan-400/55 hover:bg-cyan-500/[0.07] hover:text-foreground hover:shadow-[inset_0_1px_0_0_rgba(103,232,249,0.24),0_0_16px_-5px_rgba(56,189,248,0.38)] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none dark:border-white/15",
        className,
      )}
    >
      {meta.renderIcon()}
      <span>{meta.label}</span>
      <ExternalLinkSquareDuoStrokeIcon className="size-3 text-muted-foreground/70 transition-colors group-hover/tech:text-cyan-400" />
    </a>
  );
}
