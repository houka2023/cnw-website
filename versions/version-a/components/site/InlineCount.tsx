"use client";

import { useReducedMotion } from "motion/react";
import { NumberTicker } from "@/components/ui/number-ticker";

// A quiet count-up for a number that sits inside a sentence.
export default function InlineCount({ value }: { value: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{value.toLocaleString("en-US")}</>;
  return (
    <NumberTicker
      value={value}
      startValue={Math.round(value * 0.85)}
      className="tracking-normal text-current"
    />
  );
}
