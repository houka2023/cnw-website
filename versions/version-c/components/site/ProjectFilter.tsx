"use client";

import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProjectSummary } from "@/lib/projects";

const filters = ["すべて", "通信", "金融", "行政", "その他"] as const;

export function ProjectFilter({ projects }: { projects: ProjectSummary[] }) {
  return (
    <Tabs defaultValue="すべて" className="gap-0">
      <TabsList
        variant="line"
        aria-label="分野で絞り込む"
        className="h-auto! w-full flex-wrap justify-start gap-x-3 gap-y-0 sm:gap-x-6 rounded-none border-b border-ink p-0"
      >
        {filters.map((f) => {
          const count = f === "すべて" ? projects.length : projects.filter((p) => p.industry === f).length;
          return (
            <TabsTrigger
              key={f}
              value={f}
              className="h-11! flex-none rounded-none px-0 text-sm font-bold text-ink-2 after:bottom-[-1px]! after:bg-seiji data-active:text-ink"
            >
              {f}
              <span className="font-display text-xs font-normal tabular-nums">{count}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>

      {filters.map((f) => (
        <TabsContent key={f} value={f} className="text-base">
          <ul>
            {projects
              .filter((p) => f === "すべて" || p.industry === f)
              .map((p) => (
                <li key={p.slug} className="border-b border-line">
                  <Link
                    href={`/projects/${p.slug}/`}
                    className="group grid gap-x-6 gap-y-1 py-4 md:grid-cols-[4em_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline"
                  >
                    <span className="text-[13px] text-ink-2">{p.industry}</span>
                    <span className="leading-[1.6] decoration-seiji decoration-2 underline-offset-6 group-hover:underline">
                      {p.title}
                    </span>
                    <span className="text-[13px] text-ink-2">{p.client}</span>
                    <span className="text-[13px] leading-[1.7] text-ink-2">{p.tech.join("、")}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}
