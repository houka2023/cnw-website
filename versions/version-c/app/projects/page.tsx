import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { ProjectFilter } from "@/components/site/ProjectFilter";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "実績",
  description: "通信・金融・行政を中心に、株式会社チャイナネットワークが担当したシステム開発の実績一覧。",
};

export default function ProjectsPage() {
  const featured = projects.find((p) => p.featured)!;
  // Featured project leads the list too, so the counts match the total.
  const ordered = [featured, ...projects.filter((p) => !p.featured)];

  return (
    <>
      <PageHeader
        title="実績"
        lead={`これまでに担当した${projects.length}件のシステム開発の一覧です。分野で絞り込めます。`}
        crumbs={[{ label: "実績" }]}
      />

      <section className="wrap pb-12 md:pb-16" aria-labelledby="featured-title">
        <Link
          href={`/projects/${featured.slug}/`}
          className="group grid grid-cols-1 gap-6 rounded-[2px] bg-panel p-6 md:grid-cols-[5fr_7fr] md:gap-12 md:p-10"
        >
          <div>
            <p className="text-[13px] text-ink-2">最近の案件</p>
            <h2
              id="featured-title"
              className="mt-3 text-[clamp(22px,2.2vw,30px)] leading-[1.5] decoration-seiji decoration-2 underline-offset-8 group-hover:underline"
            >
              {featured.title}
            </h2>
            <p className="mt-3 text-[13px] text-ink-2">
              {featured.industry}　{featured.client}
            </p>
          </div>
          <div>
            <p className="text-[15px] leading-[1.9] text-ink-2">{featured.excerpt}</p>
            <p className="mt-4 text-[13px] leading-[1.7] text-ink-2">{featured.tech.join("、")}</p>
          </div>
        </Link>
      </section>

      <section className="wrap pb-16 md:pb-32" aria-label="実績一覧">
        <ProjectFilter projects={ordered} />
      </section>
    </>
  );
}
