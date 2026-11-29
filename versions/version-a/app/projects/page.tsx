import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import CtaBand from "@/components/site/CtaBand";
import ProjectsLedger from "@/components/site/ProjectsLedger";
import AiPillars from "@/components/site/AiPillars";
import LedgerGrid from "@/components/site/LedgerGrid";
import { getProjectHighlight, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "案件実績",
  description: "AIを活用した鉄道の探傷判定支援システムをはじめ、通信・金融・行政を中心とした株式会社チャイナネットワークのシステム開発実績の一覧です。",
};

export default function ProjectsPage() {
  const featured = projects.find((p) => p.featured)!;
  const highlight = getProjectHighlight(featured.slug);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "実績" }]}
        title="案件実績"
        lead={`AIを活用した鉄道の探傷判定支援から、通信・金融・行政の基幹システムまで。これまで携わってきた${projects.length}件のシステム開発です。分野で絞り込めます。`}
      />

      {/* Showcase: the AI project leads the page */}
      <section className="relative z-10 overflow-hidden bg-ai-deep text-white" aria-labelledby="showcase-title">
        <LedgerGrid tone="white" span="full" mask="linear-gradient(to left, #000 10%, transparent 75%)" />
        <div className="wrap relative grid gap-y-8 py-16 md:grid-cols-12 md:gap-x-8 md:py-24">
          <div className="md:col-span-3">
            <span className="tag text-white/70 before:bg-white">注目の案件</span>
            <p aria-hidden="true" className="mt-4 text-[clamp(72px,9vw,128px)] leading-none font-medium tracking-[-0.02em]">
              AI
            </p>
            <p className="mt-4 text-sm leading-[1.8] text-white/70">
              {featured.industry}　{featured.client}
            </p>
          </div>
          <div className="min-w-0 md:col-span-9">
            <h2 id="showcase-title" className="text-[clamp(24px,2.8vw,36px)] leading-[1.45] font-normal">
              {featured.title}
            </h2>
            <p className="mt-5 max-w-[40em] text-[15px] leading-[1.9] text-white/80">{featured.excerpt}</p>
            {highlight && (
              <div className="mt-10">
                <AiPillars pillars={highlight.pillars} />
              </div>
            )}
            <Link
              href={`/projects/${featured.slug}/`}
              className="mt-4 inline-flex min-h-11 items-center font-medium text-white underline decoration-white/50 underline-offset-[6px] transition-colors hover:decoration-white"
            >
              案件の概要を見る
            </Link>
          </div>
        </div>
      </section>

      <Section label="一覧" title="これまでの案件">
        <ProjectsLedger projects={projects} />
      </Section>

      <CtaBand />
    </>
  );
}
