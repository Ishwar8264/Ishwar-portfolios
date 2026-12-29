import Image from "next/image";
import type React from "react";

import {
  CheckTickCircleContrastIcon,
  CreditCardIcon,
  DatabaseIcon,
  ExternalLinkSquareDuoStrokeIcon,
  GlobeIcon,
  LayerThreeContrastIcon,
  LightningThunderElectricOnContrastIcon,
  MapIcon,
  RocketShipContrastIcon,
  ShieldIcon,
  SparkleAi01ContrastIcon,
} from "@/components/icons/pika";
import { cn } from "@/lib/utils";

type TechMeta = {
  label: string;
  href: string;
  renderIcon: () => React.ReactNode;
};

function PublicSvgIcon({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={14}
      height={14}
      className="size-3.5 shrink-0 object-contain"
    />
  );
}

function NextjsSvg() {
  return (
    <svg
      viewBox="0 0 128 128"
      className="size-3.5 shrink-0 rounded-full ring-1 ring-white/25"
      aria-hidden="true"
    >
      <circle cx="64" cy="64" r="64" fill="#000000" />
      <path
        fill="#ffffff"
        d="M106.317 112.014 49.167 38.4H38.4v51.179h8.614v-40.24l52.54 67.884a64.216 64.216 0 0 0 6.763-5.209z"
      />
      <path fill="#ffffff" fillOpacity="0.82" d="M81.778 38.4h8.533v51.2h-8.533z" />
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

function JavaScriptSvg() {
  return (
    <svg
      viewBox="0 0 128 128"
      className="size-3.5 shrink-0 rounded-[3px]"
      aria-hidden="true"
    >
      <path fill="#F0DB4F" d="M1.408 1.408h125.184v125.185H1.408z" />
      <path
        fill="#323330"
        d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237z"
      />
    </svg>
  );
}

function Html5Svg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        fill="#E44D26"
        d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z"
      />
      <path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
      <path
        fill="#EBEBEB"
        d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z"
      />
      <path
        fill="#ffffff"
        d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z"
      />
    </svg>
  );
}

function Css3Svg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        fill="#1572B6"
        d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z"
      />
      <path
        fill="#33A9DC"
        d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z"
      />
      <path
        fill="#ffffff"
        d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95V51.429z"
      />
      <path
        fill="#EBEBEB"
        d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018v-14.39z"
      />
      <path
        fill="#ffffff"
        d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z"
      />
      <path
        fill="#EBEBEB"
        d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z"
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

function ReduxSvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        fill="#764ABC"
        d="M88.69 88.11c-9 18.4-24.76 30.78-45.61 34.85a39.73 39.73 0 0 1-9.77 1.14c-12 0-23-5-28.34-13.19C-2.2 100-4.64 76.87 19 59.76c.48 2.61 1.46 6.19 2.11 8.31A38.24 38.24 0 0 0 10 81.1c-4.4 8.64-3.91 17.27 1.3 25.25 3.6 5.38 9.3 8.65 16.63 9.65a44 44 0 0 0 26.55-5c12.71-6.68 21.18-14.66 26.72-25.57a9.32 9.32 0 0 1-2.61-6A9.12 9.12 0 0 1 87.37 70h.34a9.15 9.15 0 0 1 1 18.25zm28.67-20.2c12.21 13.84 12.54 30.13 7.82 39.58-4.4 8.63-16 17.27-31.6 17.27a50.48 50.48 0 0 1-21-5.05c2.29-1.63 5.54-4.24 7.33-5.87a41.54 41.54 0 0 0 16 3.42c10.1 0 17.75-4.72 22.31-13.35 2.93-5.7 3.1-12.38.33-19.22a43.61 43.61 0 0 0-17.27-20.85 62 62 0 0 0-34.74-10.59h-2.93a9.21 9.21 0 0 1-8 5.54h-.31a9.13 9.13 0 0 1-.3-18.25h.33a9 9 0 0 1 8 4.89h2.61c20.8 0 39.06 7.98 51.42 22.48zm-82.75 23a7.31 7.31 0 0 1 1.14-4.73c-9.12-15.8-14-35.83-6.51-56.68C34.61 13.83 48.13 3.24 62.79 3.24c15.64 0 31.93 13.69 33.88 40.07-2.44-.81-6-2-8.14-2.44-.53-8.63-7.82-30.13-25.09-29.81-6.19.17-15.31 3.1-20 9.12a43.69 43.69 0 0 0-9.64 25.25 59.61 59.61 0 0 0 8.47 36.16 2.75 2.75 0 0 1 1.14-.16h.32a9.121 9.121 0 0 1 .33 18.24h-.33a9.16 9.16 0 0 1-9.12-8.79z"
      />
    </svg>
  );
}

function MobxSvg() {
  return (
    <svg
      viewBox="0 0 128 128"
      className="size-3.5 shrink-0 rounded-[3px]"
      aria-hidden="true"
    >
      <rect width="128" height="128" rx="18" fill="#EA6618" />
      <path
        fill="#ffffff"
        d="M47.46 48.516h7.11c2.836 10.691 6.063 20.074 9.66 28.543 4.075-9.528 7.063-18.918 9.59-28.543h6.723c-3.012 11.96-7.934 24.02-13.566 36.464H61.03c-5.41-11.793-10.015-23.918-13.57-36.464ZM24 29.988h15.813v67.817H23.93v-5.227h9.734V35.074H24Zm80.082 5.086h-9.664v57.504h9.734v5.227H88.27V29.988h15.812Z"
      />
    </svg>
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

function RadixSvg() {
  return (
    <svg
      viewBox="0 0 25 25"
      className="size-3.5 shrink-0 text-foreground"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 25C7.58173 25 4 21.4183 4 17C4 12.5817 7.58173 9 12 9V25Z" />
      <path d="M12 0H4V8H12V0Z" />
      <path d="M17 8C19.2091 8 21 6.20914 21 4C21 1.79086 19.2091 0 17 0C14.7909 0 13 1.79086 13 4C13 6.20914 14.7909 8 17 8Z" />
    </svg>
  );
}

function MotionSvg() {
  return (
    <svg
      viewBox="0 0 128 128"
      className="size-3.5 shrink-0 rounded-[3px]"
      aria-hidden="true"
    >
      <rect width="128" height="128" rx="26" fill="#FFF312" />
      <path
        fill="#0F0F12"
        d="M27 92V36h17l20 30 20-30h17v56H85V61L64 90 43 61v31H27z"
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

function ExpressSvg() {
  return (
    <svg
      viewBox="0 0 128 128"
      className="size-3.5 shrink-0 text-foreground"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M126.67 98.44c-4.56 1.16-7.38.05-9.91-3.75-5.68-8.51-11.95-16.63-18-24.9-.78-1.07-1.59-2.12-2.6-3.45C89 76 81.85 85.2 75.14 94.77c-2.4 3.42-4.92 4.91-9.4 3.7l26.92-36.13L67.6 29.71c4.31-.84 7.29-.41 9.93 3.45 5.83 8.52 12.26 16.63 18.67 25.21 6.45-8.55 12.8-16.67 18.8-25.11 2.41-3.42 5-4.72 9.33-3.46-3.28 4.35-6.49 8.63-9.72 12.88-4.36 5.73-8.64 11.53-13.16 17.14-1.61 2-1.35 3.3.09 5.19C109.9 76 118.16 87.1 126.67 98.44zM1.33 61.74c.72-3.61 1.2-7.29 2.2-10.83 6-21.43 30.6-30.34 47.5-17.06C60.93 41.64 63.39 52.62 62.9 65H7.1c-.84 22.21 15.15 35.62 35.53 28.78 7.15-2.4 11.36-8 13.47-15 1.07-3.51 2.84-4.06 6.14-3.06-1.69 8.76-5.52 16.08-13.52 20.66-12 6.86-29.13 4.64-38.14-4.89C5.26 85.89 3 78.92 2 71.39c-.15-1.2-.46-2.38-.7-3.57q.03-3.04.03-6.08zm5.87-1.49h50.43c-.33-16.06-10.33-27.47-24-27.57-15-.12-25.78 11.02-26.43 27.57z" />
    </svg>
  );
}

function AxiosSvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        fill="#671DDF"
        d="M34 43.98 61.38 21.07l.04 91.49-9.32 7.74-.15-76.09zM96.96 82.32 69.58 105.23 69.54 13.74 78.86 6l.15 76.09z"
      />
    </svg>
  );
}

function GitSvg() {
  return (
    <svg viewBox="0 0 128 128" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        fill="#F34F29"
        d="M124.737 58.378L69.621 3.264c-3.172-3.174-8.32-3.174-11.497 0L46.68 14.71l14.518 14.518c3.375-1.139 7.243-.375 9.932 2.314 2.703 2.706 3.461 6.607 2.294 9.993l13.992 13.993c3.385-1.167 7.292-.413 9.994 2.295 3.78 3.777 3.78 9.9 0 13.679a9.673 9.673 0 0 1-13.683 0 9.677 9.677 0 0 1-2.105-10.521L68.574 47.933l-.002 34.341a9.708 9.708 0 0 1 2.559 1.828c3.778 3.777 3.778 9.898 0 13.683-3.779 3.777-9.904 3.777-13.679 0-3.778-3.784-3.778-9.905 0-13.683a9.65 9.65 0 0 1 3.167-2.11V47.333a9.581 9.581 0 0 1-3.167-2.111c-2.862-2.86-3.551-7.06-2.083-10.576L41.056 20.333 3.264 58.123a8.133 8.133 0 0 0 0 11.5l55.117 55.114c3.174 3.174 8.32 3.174 11.499 0l54.858-54.858a8.135 8.135 0 0 0-.001-11.501z"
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
  // Core Frontend & Frameworks
  "next.js": {
    label: "Next.js",
    href: "https://nextjs.org",
    renderIcon: () => <NextjsSvg />,
  },
  "next.js app router": {
    label: "Next.js App Router",
    href: "https://nextjs.org/docs/app",
    renderIcon: () => <NextjsSvg />,
  },
  "next.js (app router)": {
    label: "Next.js App Router",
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
  "react 19": {
    label: "React 19",
    href: "https://react.dev/blog/2024/12/05/react-19",
    renderIcon: () => <ReactSvg />,
  },
  "react.js (react 19)": {
    label: "React 19",
    href: "https://react.dev",
    renderIcon: () => <ReactSvg />,
  },
  typescript: {
    label: "TypeScript",
    href: "https://www.typescriptlang.org",
    renderIcon: () => <TypeScriptSvg />,
  },
  javascript: {
    label: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    renderIcon: () => <JavaScriptSvg />,
  },
  "javascript (es6+)": {
    label: "JavaScript (ES6+)",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    renderIcon: () => <JavaScriptSvg />,
  },
  html5: {
    label: "HTML5",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    renderIcon: () => <Html5Svg />,
  },
  css3: {
    label: "CSS3",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    renderIcon: () => <Css3Svg />,
  },

  // UI Systems, Motion & 3D Maps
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
  "shadcn/ui": {
    label: "shadcn/ui",
    href: "https://ui.shadcn.com",
    renderIcon: () => <ShadcnSvg />,
  },
  "radix ui": {
    label: "Radix UI",
    href: "https://www.radix-ui.com",
    renderIcon: () => <RadixSvg />,
  },
  "radix ui / base ui": {
    label: "Radix & Base UI",
    href: "https://www.radix-ui.com",
    renderIcon: () => <RadixSvg />,
  },
  "base ui": {
    label: "Base UI",
    href: "https://base-ui.com",
    renderIcon: () => <RadixSvg />,
  },
  motion: {
    label: "Motion",
    href: "https://motion.dev",
    renderIcon: () => <MotionSvg />,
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
  "interactive maps": {
    label: "Interactive Maps",
    href: "https://www.mapbox.com/mapbox-gljs",
    renderIcon: () => (
      <MapIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
    ),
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

  // State & Client Architecture
  zustand: {
    label: "Zustand",
    href: "https://zustand.docs.pmnd.rs",
    renderIcon: () => <ZustandIcon />,
  },
  "redux toolkit": {
    label: "Redux Toolkit",
    href: "https://redux-toolkit.js.org",
    renderIcon: () => <ReduxSvg />,
  },
  mobx: {
    label: "MobX",
    href: "https://mobx.js.org",
    renderIcon: () => <MobxSvg />,
  },
  "react context": {
    label: "React Context",
    href: "https://react.dev/learn/passing-data-deeply-with-context",
    renderIcon: () => <ReactSvg />,
  },
  "react context api": {
    label: "React Context",
    href: "https://react.dev/learn/passing-data-deeply-with-context",
    renderIcon: () => <ReactSvg />,
  },
  "wcag / a11y": {
    label: "WCAG / a11y",
    href: "https://www.w3.org/WAI/standards-guidelines/wcag/",
    renderIcon: () => (
      <CheckTickCircleContrastIcon className="size-3.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
    ),
  },
  "responsive ui": {
    label: "Responsive UI",
    href: "https://web.dev/articles/responsive-web-design-basics",
    renderIcon: () => (
      <SparkleAi01ContrastIcon className="size-3.5 shrink-0 text-purple-500 dark:text-purple-400" />
    ),
  },

  // Backend APIs & Databases
  "node.js": {
    label: "Node.js",
    href: "https://nodejs.org",
    renderIcon: () => <PublicSvgIcon src="/icons/nodejs.svg" />,
  },
  "express.js": {
    label: "Express.js",
    href: "https://expressjs.com",
    renderIcon: () => <ExpressSvg />,
  },
  postgresql: {
    label: "PostgreSQL",
    href: "https://www.postgresql.org",
    renderIcon: () => <PublicSvgIcon src="/icons/postgresql.svg" />,
  },
  mongodb: {
    label: "MongoDB",
    href: "https://www.mongodb.com",
    renderIcon: () => <PublicSvgIcon src="/icons/mongodb.svg" />,
  },
  "database & apis": {
    label: "Database & APIs",
    href: "https://www.postgresql.org/docs/",
    renderIcon: () => (
      <DatabaseIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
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
  axios: {
    label: "Axios",
    href: "https://axios-http.com",
    renderIcon: () => <AxiosSvg />,
  },

  // Auth, Security & Payments
  "better auth": {
    label: "Better Auth",
    href: "https://www.better-auth.com",
    renderIcon: () => <BetterAuthSvg />,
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
  "payment system": {
    label: "Payment System",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/Payment_Request_API",
    renderIcon: () => (
      <CreditCardIcon className="size-3.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
    ),
  },
  "protected routes": {
    label: "Protected Routes",
    href: "https://nextjs.org/docs/app/guides/authentication",
    renderIcon: () => <NextjsSvg />,
  },
  "session security": {
    label: "Session Security",
    href: "https://owasp.org/www-project-top-ten/",
    renderIcon: () => (
      <ShieldIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
    ),
  },

  // Performance, SEO & Dev Tooling
  "core web vitals": {
    label: "Core Web Vitals",
    href: "https://web.dev/explore/vitals",
    renderIcon: () => (
      <LightningThunderElectricOnContrastIcon className="size-3.5 shrink-0 text-amber-500 dark:text-amber-400" />
    ),
  },
  "seo & json-ld": {
    label: "SEO & JSON-LD",
    href: "https://schema.org",
    renderIcon: () => (
      <RocketShipContrastIcon className="size-3.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
    ),
  },
  git: {
    label: "Git",
    href: "https://git-scm.com",
    renderIcon: () => <GitSvg />,
  },
  "github actions": {
    label: "GitHub Actions",
    href: "https://github.com/features/actions",
    renderIcon: () => <PublicSvgIcon src="/icons/githubactions.svg" />,
  },
  "swagger ui": {
    label: "Swagger UI",
    href: "https://swagger.io/tools/swagger-ui/",
    renderIcon: () => <SwaggerSvg />,
  },
  postman: {
    label: "Postman",
    href: "https://www.postman.com",
    renderIcon: () => <PublicSvgIcon src="/icons/postman.svg" />,
  },
  cloudinary: {
    label: "Cloudinary",
    href: "https://cloudinary.com",
    renderIcon: () => <CloudinarySvg />,
  },
  "chrome devtools": {
    label: "Chrome DevTools",
    href: "https://developer.chrome.com/docs/devtools",
    renderIcon: () => <PublicSvgIcon src="/icons/chrome.svg" />,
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
