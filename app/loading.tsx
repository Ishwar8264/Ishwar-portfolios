import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Ishwar Sahani portfolio"
      className="relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden bg-background"
    >
      {/* Subtle Centered Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-64 rounded-full bg-linear-to-tr from-cyan-500/18 via-indigo-500/14 to-purple-500/18 blur-3xl"
      />

      <div className="relative flex flex-col items-center gap-4">
        {/* Soft Pulsing Outer Ring */}
        <div className="relative flex size-24 items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-cyan-400/25 opacity-40 [animation-duration:2.2s] motion-reduce:hidden"
          />

          {/* 360° Spinning Conic-Gradient Precision Border Medallion */}
          <div className="relative inline-flex size-20 overflow-hidden rounded-full p-[2px] shadow-[0_0_36px_-6px_rgba(56,189,248,0.55)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-1000%] animate-[spin_2.4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#22d3ee_0%,#818cf8_34%,#c084fc_56%,rgba(56,189,248,0.12)_78%,#22d3ee_100%)] motion-reduce:animate-none"
            />

            {/* Inner Specular Glass Logo Badge */}
            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-slate-950 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]">
              <Image
                src="/images/profile/ishwar-logo.png"
                alt="Ishwar Sahani logo"
                width={40}
                height={40}
                priority
                className="size-10 animate-pulse rounded-lg object-contain [animation-duration:2s] motion-reduce:animate-none"
              />
            </div>
          </div>
        </div>

        <span className="sr-only">Loading Ishwar Sahani portfolio...</span>
      </div>
    </div>
  );
}
