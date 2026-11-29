import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import CtaBand from "@/components/site/CtaBand";
import ProjectsLedger from "@/components/site/ProjectsLedger";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "案件実績",
  description: "通信・金融・行政を中心とした、株式会社チャイナネットワークのシステム開発実績の一覧です。",
};

export default function ProjectsPage() {
  const featured = projects.find((p) => p.featured)!;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "実績" }]}
        title="案件実績"
        lead={`通信・金融・行政を中心に、これまで携わってきた${projects.length}件のシステム開発です。分野で絞り込めます。`}
      />

      <Section label="注目の案件" title="最近の案件">
        <article className="border-t border-ink bg-ai-soft px-5 py-8 md:px-8 md:py-10">
          <p className="text-sm text-ai">
            {featured.industry}　{featured.client}
          </p>
          <h3 className="mt-3 text-[clamp(22px,2.4vw,30px)] leading-[1.45] font-normal">{featured.title}</h3>
          <p className="mt-4 max-w-[40em] text-[15px] leading-[1.9] text-ink-2">{featured.excerpt}</p>
          <p className="mt-4 text-xs leading-[1.7] text-ink-2">{featured.tech.join(" / ")}</p>
          <Button asChild className="mt-6">
            <Link href={`/projects/${featured.slug}/`}>案件の詳細を見る</Link>
          </Button>
        </article>
      </Section>

      <Section label="一覧" title="これまでの案件">
        <ProjectsLedger projects={projects} />
      </Section>

      <CtaBand />
    </>
  );
}
