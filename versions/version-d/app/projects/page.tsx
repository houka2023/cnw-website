import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import ContactBand from "@/components/site/ContactBand";
import ProjectsList from "@/components/site/ProjectsList";
import AiPillars from "@/components/site/AiPillars";
import { photos } from "@/lib/photos";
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
        en="Works"
        crumbs={[{ label: "実績" }]}
        title="案件実績"
        lead={`AIを活用した鉄道の探傷判定支援から、通信・金融・行政の基幹システムまで。これまで携わってきた${projects.length}件のシステム開発です。分野で絞り込めます。`}
        photo={photos.tocho}
        position="center 35%"
      />

      {/* Showcase: the AI project leads the page */}
      <section aria-labelledby="showcase-title">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[240px] overflow-hidden md:min-h-[420px]">
            <Image
              src={photos.train}
              alt="走行中の高速鉄道"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center bg-mist px-5 py-12 md:px-14 md:py-16">
            <p className="text-[13px] font-bold text-ai">
              注目の案件　{featured.industry}　{featured.client}
            </p>
            <p lang="en" className="en mt-2 text-[clamp(40px,5vw,68px)] leading-none text-ai">
              AI × Robotics
            </p>
            <h2 id="showcase-title" className="mt-5 text-[clamp(20px,2vw,26px)] leading-[1.5] text-ai-deep">
              {featured.title}
            </h2>
            <p className="mt-4 max-w-[32em] text-[15px] leading-[1.9] text-ink-2">{featured.excerpt}</p>
            <Button asChild className="mt-7 self-start">
              <Link href={`/projects/${featured.slug}/`}>案件の概要を見る</Link>
            </Button>
          </div>
        </div>
        {highlight && (
          <div className="wrap py-12 md:py-16">
            <AiPillars pillars={highlight.pillars} />
          </div>
        )}
      </section>

      <Section en="All Works" label="一覧" title="これまでの案件" tone="pale">
        <ProjectsList projects={projects} />
      </Section>

      <ContactBand />
    </>
  );
}
