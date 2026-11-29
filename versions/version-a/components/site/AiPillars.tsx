import type { ProjectHighlight } from "@/lib/projects";

// The three selling points of a showcased project, as ruled columns on a dark band.
export default function AiPillars({ pillars }: { pillars: ProjectHighlight["pillars"] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-3">
      {pillars.map((x) => (
        <li key={x.tag} className="border-t border-white/30 py-5">
          <p className="text-[13px] font-medium text-white/70">{x.tag}</p>
          <h3 className="mt-1 text-[18px] leading-[1.5] font-medium">{x.title}</h3>
          <p className="mt-2 text-[14px] leading-[1.85] text-white/80">{x.body}</p>
        </li>
      ))}
    </ul>
  );
}
