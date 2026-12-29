"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

type TimelineSpineProps = {
  children: React.ReactNode;
};

export default function TimelineSpine({ children }: TimelineSpineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 72%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.4,
  });

  const beamScaleY = useTransform(smoothProgress, [0, 1], [0.14, 1]);

  return (
    <div ref={containerRef} className="relative space-y-5">
      {/* Dead-center 16px (left-4 -translate-x-1/2) continuous timeline track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-7 bottom-7 left-4 hidden w-[2px] -translate-x-1/2 sm:block"
      >
        {/* Subtle base rail */}
        <div className="h-full w-full rounded-full bg-foreground/12 [mask-image:linear-gradient(to_bottom,black_0%,black_88%,transparent_100%)] dark:bg-white/12" />

        {/* Scroll-linked luminous gradient beam + soft halo */}
        {shouldReduceMotion ? (
          <div className="absolute inset-0 rounded-full bg-linear-to-b from-emerald-400 via-cyan-400 to-indigo-500/40" />
        ) : (
          <>
            <motion.div
              style={{ scaleY: beamScaleY }}
              className="absolute inset-0 origin-top rounded-full bg-linear-to-b from-emerald-400 via-cyan-400 to-indigo-500 opacity-45 blur-[3px]"
            />
            <motion.div
              style={{ scaleY: beamScaleY }}
              className="absolute inset-0 origin-top rounded-full bg-linear-to-b from-emerald-400 via-cyan-400 to-indigo-500"
            />
          </>
        )}
      </div>

      {children}
    </div>
  );
}
