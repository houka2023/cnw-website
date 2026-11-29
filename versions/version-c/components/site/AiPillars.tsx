import type { ProjectHighlight } from "@/lib/projects";

// The three selling points of a showcased project, as ruled columns on the dark band.
export function AiPillars({ pillars }: { pillars: ProjectHighlight["pillars"] }) {
  return (
    <div className="grid border-t border-white/15 md:grid-cols-3">
      {pillars.map((x, i) => (
        <div key={x.tag} className={"border-b border-white/15 py-5 md:pr-5" + (i > 0 ? " md:border-l md:pl-5" : "")}>
          <span className="block text-[13px] text-white/70">{x.tag}</span>
          <b className="mt-1 block text-lg leading-[1.5] text-seiji-light">{x.title}</b>
          <span className="mt-2 block text-sm leading-[1.85] text-white/80">{x.body}</span>
        </div>
      ))}
    </div>
  );
}
