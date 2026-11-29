"use client";

import { useSyncExternalStore } from "react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

// The ledger's ruled grid, extended into the page background (DESIGN.md 2-9).
// "rails" keeps the grid between the vertical guide lines so the first grid line
// sits on the guide; "full" spans the section (for bands that cover the guides).

const CELL = 48;
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(REDUCED);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

// Cells shown (without fading) when the visitor prefers reduced motion
const STILL_CELLS: [number, number][] = [
  [19, 1],
  [22, 2],
  [16, 3],
  [24, 4],
  [20, 5],
  [5, 1],
  [7, 6],
];

const tones = {
  ai: "stroke-ai/[0.12] fill-ai/[0.07] text-ai",
  // Home hero: the one place the grid is meant to be noticed
  hero: "stroke-ai/[0.18] fill-ai/[0.08] text-ai",
  white: "stroke-white/[0.08] fill-white/[0.06] text-white",
};

export default function LedgerGrid({
  animated = false,
  tone = "ai",
  span = "rails",
  mask,
  className,
}: {
  animated?: boolean;
  tone?: keyof typeof tones;
  span?: "rails" | "full";
  mask?: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-0",
        span === "rails"
          ? "left-[10px] right-[10px] md:left-[max(24px,calc(50%-616px))] md:right-[max(24px,calc(50%-616px))]"
          : "inset-x-0",
        className,
      )}
      style={mask ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
    >
      {animated && !reduced ? (
        <AnimatedGridPattern
          width={CELL}
          height={CELL}
          x={0}
          y={-1}
          numSquares={tone === "hero" ? 36 : 24}
          maxOpacity={tone === "hero" ? 0.18 : 0.12}
          duration={5}
          repeatDelay={1.5}
          className={tones[tone]}
        />
      ) : (
        <GridPattern
          width={CELL}
          height={CELL}
          x={0}
          y={-1}
          squares={animated ? STILL_CELLS : undefined}
          className={tones[tone]}
        />
      )}
    </div>
  );
}
