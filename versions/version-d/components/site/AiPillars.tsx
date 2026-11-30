import type { ProjectHighlight } from "@/lib/projects";

// The three selling points of a showcased project, as columns under a 藍 rule.
export default function AiPillars({ pillars }: { pillars: ProjectHighlight["pillars"] }) {
  return (
    <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
      {pillars.map((x) => (
        <li key={x.tag} className="border-t-2 border-ai pt-4">
          <p className="text-[13px] font-bold text-ai">{x.tag}</p>
          <h3 className="mt-1 text-[18px] leading-[1.5] text-ai-deep">{x.title}</h3>
          <p className="mt-2 text-[14px] leading-[1.85] text-ink-2">{x.body}</p>
        </li>
      ))}
    </ul>
  );
}
