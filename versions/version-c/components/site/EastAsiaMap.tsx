import { createMap } from "svg-dotted-map";
import { cn } from "@/lib/utils";

// Dotted map of East Asia (eastern China, Korea, Japan) rendered at build time.
// All dots go into one <path> of zero-length round-capped segments, so a map
// costs a few KB of HTML instead of one <circle> per dot.

const VIEW_W = 160;
const VIEW_H = 100;
const REGION = { lat: { min: 22, max: 44 }, lng: { min: 108, max: 150 } };
const CITIES = [
  { key: "hangzhou", lat: 30.27, lng: 120.15 },
  { key: "tokyo", lat: 35.68, lng: 139.69 },
];

type Built = { d: string; markers: { key: string; x: number; y: number }[] };
const cache = new Map<number, Built>();

const r2 = (n: number) => Math.round(n * 100) / 100;
// Dot coordinates only need 0.1 unit (~1px at the largest size)
const r1 = (n: number) => Math.round(n * 10) / 10;

function build(samples: number): Built {
  const hit = cache.get(samples);
  if (hit) return hit;

  const { points, addMarkers } = createMap({ width: VIEW_W, height: VIEW_H, mapSamples: samples, region: REGION });

  // Offset every other row by half a step for a hex-like grid (same as Magic UI DottedMap)
  const rows = [...new Set(points.map((p) => p.y))].sort((a, b) => a - b);
  const rowIndex = new Map(rows.map((y, i) => [y, i]));
  let step = Infinity;
  const byRow = new Map<number, number[]>();
  for (const p of points) byRow.set(p.y, [...(byRow.get(p.y) ?? []), p.x]);
  for (const xs of byRow.values()) {
    xs.sort((a, b) => a - b);
    for (let i = 1; i < xs.length; i++) if (xs[i] - xs[i - 1] > 0) step = Math.min(step, xs[i] - xs[i - 1]);
  }
  if (!Number.isFinite(step)) step = 1;
  const shift = (y: number) => ((rowIndex.get(y) ?? 0) % 2 === 1 ? step / 2 : 0);

  const d = points.map((p) => `M${r1(p.x + shift(p.y))} ${r1(p.y)}h0`).join("");
  const markers = addMarkers(CITIES).map((m) => ({ key: m.key, x: r2(m.x), y: r2(m.y) }));

  const built = { d, markers };
  cache.set(samples, built);
  return built;
}

export function EastAsiaMap({
  className,
  samples = 3000,
  dotSize = 0.7,
  markers = true,
  arc = "none",
  id = "map",
}: {
  className?: string;
  samples?: number;
  dotSize?: number;
  markers?: boolean;
  /** "draw" reveals the Hangzhou→Tokyo line once on load; "static" shows it drawn. */
  arc?: "none" | "static" | "draw";
  /** Unique per instance on a page, so each map's clipPath id is distinct. */
  id?: string;
}) {
  const { d, markers: points } = build(samples);
  const hz = points.find((m) => m.key === "hangzhou")!;
  const tk = points.find((m) => m.key === "tokyo")!;
  const cx = (hz.x + tk.x) / 2;
  const cy = Math.min(hz.y, tk.y) - 14;
  const clipId = `arc-reveal-${id}`;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none block h-auto w-full overflow-visible", className)}
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth={dotSize} strokeLinecap="round" />

      {arc !== "none" && (
        <>
          {arc === "draw" && (
            <defs>
              <clipPath id={clipId}>
                <rect className="map-arc-reveal" x={hz.x - 2} y={0} width={tk.x - hz.x + 4} height={VIEW_H} />
              </clipPath>
            </defs>
          )}
          <path
            d={`M${hz.x} ${hz.y}Q${r2(cx)} ${r2(cy)} ${tk.x} ${tk.y}`}
            fill="none"
            stroke="var(--map-accent, #2f6f62)"
            strokeWidth={1.5}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            clipPath={arc === "draw" ? `url(#${clipId})` : undefined}
          />
        </>
      )}

      {markers &&
        points.map((m) => (
          <g key={m.key}>
            <circle
              cx={m.x}
              cy={m.y}
              r={1.6}
              fill="none"
              stroke="var(--map-accent, #2f6f62)"
              strokeOpacity={0.45}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={m.x} cy={m.y} r={0.7} fill="var(--map-accent, #2f6f62)" />
          </g>
        ))}
    </svg>
  );
}
