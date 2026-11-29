import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { ProjectFilter } from "@/components/site/ProjectFilter";
import { AiPillars } from "@/components/site/AiPillars";
import { DotPattern } from "@/components/ui/dot-pattern";
import { getProjectHighlight, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "実績",
  description: "AIを活用した鉄道の探傷判定支援システムをはじめ、通信・金融・行政を中心に株式会社チャイナネットワークが担当したシステム開発の実績一覧。",
};

export default function ProjectsPage() {
  const featured = projects.find((p) => p.featured)!;
  const highlight = getProjectHighlight(featured.slug);
  // Featured project leads the list too, so the counts match the total.
  const ordered = [featured, ...projects.filter((p) => !p.featured)];

  return (
    <>
      <PageHeader
        title="実績"
        lead={`AIを活用した鉄道の探傷判定支援から、通信・金融・行政の基幹システムまで。これまでに担当した${projects.length}件の一覧です。分野で絞り込めます。`}
        crumbs={[{ label: "実績" }]}
      />

      {/* Showcase: the AI project leads the page */}
      <section className="on-dark relative overflow-hidden" aria-labelledby="featured-title">
        <span aria-hidden className="pointer-events-none absolute top-0 right-0 h-[80%] w-[70%] md:w-[55%]">
          <DotPattern
            width={18}
            height={18}
            cr={1}
            className="text-white/10 [mask-image:radial-gradient(ellipse_at_top_right,#000_0%,transparent_65%)]"
          />
        </span>
        <div className="wrap relative py-14 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
            <div>
              <p className="text-[13px] text-white/70">注目の案件</p>
              <p
                aria-hidden="true"
                className="mt-3 font-display text-[clamp(84px,11vw,168px)] leading-[0.9] font-medium tracking-[-0.04em] text-seiji-light [font-stretch:125%]"
              >
                AI
              </p>
              <p className="mt-5 text-[13px] leading-[1.8] text-white/70">
                {featured.industry}　{featured.client}
              </p>
            </div>
            <div>
              <h2 id="featured-title" className="text-[clamp(24px,2.6vw,36px)] leading-[1.45]">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-[40em] text-[15px] leading-[1.9] text-white/80">{featured.excerpt}</p>
              <Link href={`/projects/${featured.slug}/`} className="link-u mt-4">
                案件の概要を見る
              </Link>
            </div>
          </div>
          {highlight && (
            <div className="mt-10 md:mt-14">
              <AiPillars pillars={highlight.pillars} />
            </div>
          )}
        </div>
      </section>

      <section className="wrap pt-12 pb-16 md:pt-16 md:pb-32" aria-label="実績一覧">
        <ProjectFilter projects={ordered} />
      </section>
    </>
  );
}
