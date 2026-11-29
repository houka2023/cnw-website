"use client";

import { useSyncExternalStore } from "react";

const PLACEHOLDER = "--:--";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 15000);
  return () => clearInterval(id);
}

// Local time in the given zone. The server snapshot is a fixed placeholder so
// the static HTML never disagrees with the first client render.
export function CityClock({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("ja-JP", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date()),
    () => PLACEHOLDER
  );

  return (
    <time className="font-display tabular-nums" suppressHydrationWarning>
      {time}
    </time>
  );
}
