"use client";

import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AiTag from "@/components/site/AiTag";
import { industries, type ProjectSummary } from "@/lib/projects";

const filters = ["すべて", ...industries] as const;

function Rows({ items }: { items: ProjectSummary[] }) {
  return (
    <ul className="border-b border-rule">
      {items.map((p) => (
        <li key={p.slug} className="border-t border-rule">
          <Link
            href={`/projects/${p.slug}/`}
            className="group grid grid-cols-[48px_1fr] gap-x-3 gap-y-1 py-4 transition-colors hover:bg-ai-soft md:grid-cols-[72px_1fr_200px] md:gap-x-6 md:px-3"
          >
            <span className="text-[13px] leading-[1.9] font-bold text-ai md:row-span-2">{p.industry}</span>
            <span className="text-[15px] leading-[1.6] underline-offset-4 group-hover:underline">
              {p.title}
              {p.ai && <AiTag />}
            </span>
            <span className="col-start-2 text-[13px] text-ink-2 md:col-start-3 md:row-start-1">{p.client}</span>
            <span className="col-start-2 text-xs leading-[1.7] text-ink-2">{p.tech.join(" / ")}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Works list with an industry filter.
export default function ProjectsList({ projects }: { projects: ProjectSummary[] }) {
  return (
    <Tabs defaultValue="すべて" className="gap-6">
      <TabsList
        variant="line"
        aria-label="分野で絞り込む"
        className="h-auto w-full justify-start gap-0 overflow-x-auto rounded-none border-b border-rule p-0"
      >
        {filters.map((f) => {
          const count = f === "すべて" ? projects.length : projects.filter((p) => p.industry === f).length;
          return (
            <TabsTrigger
              key={f}
              value={f}
              className="h-11 flex-none rounded-none border-0 border-b-2 border-transparent px-2.5 text-[15px] font-medium text-ink-2 after:hidden hover:text-ai data-active:border-ai data-active:font-bold data-active:text-ai sm:px-4"
            >
              {f}
              <span className="hidden text-xs font-normal text-ink-2 sm:inline">{count}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>
      {filters.map((f) => (
        <TabsContent key={f} value={f}>
          <Rows items={f === "すべて" ? projects : projects.filter((p) => p.industry === f)} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
