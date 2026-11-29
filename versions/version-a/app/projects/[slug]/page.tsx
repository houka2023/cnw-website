import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import CtaBand from "@/components/site/CtaBand";
import InlineCount from "@/components/site/InlineCount";
import { company } from "@/lib/site";
import AiPillars from "@/components/site/AiPillars";
import LedgerGrid from "@/components/site/LedgerGrid";
import {
  getProject,
  getProjectDetail,
  getProjectHighlight,
  projects,
  type ProjectDetail,
  type ProjectHighlight,
} from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "案件詳細" };
  return {
    title: `${p.title}（案件実績）`,
    description: p.excerpt ?? `${p.client}向けの${p.title}の開発実績です。`,
  };
}

function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="border-b border-rule">
      {items.map((it) => (
        <li key={it} className="flex gap-3 border-t border-rule py-3 text-[15px] leading-[1.8]">
          <span className="mt-[0.7em] size-1.5 flex-none bg-ai" aria-hidden />
          {it}
        </li>
      ))}
    </ul>
  );
}

// Overview-level page for a showcased project: selling points, what it is, what the AI does.
function HighlightSections({ h }: { h: ProjectHighlight }) {
  return (
    <>
      <section className="relative z-10 overflow-hidden bg-ai-deep text-white" aria-labelledby="highlight-title">
        <LedgerGrid tone="white" span="full" mask="linear-gradient(to left, #000 10%, transparent 75%)" />
        <div className="wrap relative grid gap-y-8 py-16 md:grid-cols-12 md:gap-x-8 md:py-20">
          <div className="md:col-span-3">
            <span className="tag text-white/70 before:bg-white">この案件の特長</span>
            <h2 id="highlight-title" className="mt-4 text-[clamp(22px,2.2vw,28px)] leading-[1.45] font-medium">
              AIが見て、ロボットが測り、人が決める
            </h2>
          </div>
          <div className="min-w-0 md:col-span-9">
            <AiPillars pillars={h.pillars} />
          </div>
        </div>
      </section>

      <Section label="概要" title="どんなシステムか" className="border-t-0">
        <div className="prose-ja max-w-[40em]">
          {h.overview.map((p) => (
            <p key={p.slice(0, 16)}>{p}</p>
          ))}
        </div>
      </Section>

      <Section label="AI" title="AIにできること">
        <ul className="grid gap-x-8 border-b border-rule md:grid-cols-2">
          {h.aiRoles.map((r) => (
            <li key={r.title} className="border-t border-rule py-5">
              <h3 className="text-[17px] leading-[1.5] font-medium">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.9] text-ink-2">{r.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 bg-ai-soft px-5 py-5 text-[15px] leading-[1.9] md:px-8">{h.note}</p>
      </Section>
    </>
  );
}

function DetailSections({ d }: { d: ProjectDetail }) {
  return (
    <>
      <Section label="背景" title="なぜ必要だったか">
        <div className="prose-ja max-w-[40em]">
          {d.background.map((p) => (
            <p key={p.slice(0, 16)}>{p}</p>
          ))}
        </div>
      </Section>

      <Section label="システム概要" title="何をつくったか">
        {d.slug === "municipal-visualization" && (
          <p className="mb-6 max-w-[30em] text-[clamp(19px,1.8vw,22px)] leading-[1.7]">
            対象は全国<InlineCount value={1700} />以上の自治体。オープンデータと定性データを掛け合わせて、自治体の特性を可視化します。
          </p>
        )}
        <div className="prose-ja max-w-[40em]">
          {d.systemOverview.map((p) => (
            <p key={p.slice(0, 16)}>{p}</p>
          ))}
        </div>
      </Section>

      {d.evaluationModel && (
        <Section label="評価モデル" title={d.evaluationModel.title}>
          <p className="max-w-[40em] text-[15px] leading-[1.9] text-ink-2">{d.evaluationModel.description}</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8">
            {d.evaluationModel.axes.map((axis) => (
              <div key={axis.name}>
                <h3 className="border-b border-ink pb-3 text-[18px] font-medium">{axis.name}</h3>
                <p className="mt-3 text-[13px] leading-[1.8] text-ink-2">{axis.description}</p>
                <ol className="mt-3 border-b border-rule text-sm">
                  {axis.metrics.map((m) => (
                    <li key={m} className="border-t border-rule py-2.5 leading-[1.6]">
                      {m}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          {d.themes && (
            <div className="mt-12">
              <h3 className="text-sm font-semibold">分析の対象テーマ</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {d.themes.map((t) => (
                  <Badge key={t} variant="outline" className="h-7 border-rule px-2.5 text-[13px] font-normal">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </Section>
      )}

      {d.features && (
        <Section label="主な機能" title="機能の構成">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
            {d.features.map((f) => (
              <div key={f.category}>
                <h3 className="border-b border-ink pb-3 text-[17px] font-medium">{f.category}</h3>
                <RuledList items={f.items} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {d.dataSources && (
        <Section label="データ" title="使用したデータ">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
            {d.dataSources.map((s) => (
              <div key={s.name}>
                <h3 className="border-b border-ink pb-3 text-[17px] font-medium">{s.name}</h3>
                <RuledList items={s.items} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {d.architecture && (
        <Section label="アーキテクチャ" title="データの流れ">
          <ol className="border-b border-rule">
            {d.architecture.map((a) => (
              <li key={a.layer} className="grid gap-1 border-t border-rule py-5 md:grid-cols-[220px_1fr] md:gap-8">
                <h3 className="text-[16px] font-medium">{a.layer}</h3>
                <p className="text-[15px] leading-[1.8] text-ink-2">{a.description}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {d.cnwScope && (
        <Section label="担当範囲" title="CNWが担当したこと">
          <RuledList items={d.cnwScope} />
          {d.team && (
            <div className="mt-12">
              <h3 className="border-b border-ink pb-3 text-sm font-semibold">体制</h3>
              <dl className="grid grid-cols-1 text-[15px] leading-[1.8] md:grid-cols-[1fr_auto]">
                {d.team.map((t) => (
                  <div key={t.role} className="contents">
                    <dt className="border-rule pt-3 md:border-b md:py-3">{t.role}</dt>
                    <dd className="border-b border-rule pb-3 text-ink-2 md:py-3 md:text-right">{t.count}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </Section>
      )}
    </>
  );
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const d = getProjectDetail(slug);
  const h = getProjectHighlight(slug);
  const related = projects.filter((x) => x.industry === p.industry && x.slug !== p.slug).slice(0, 5);

  const facts: [string, string][] = [
    ["分野", p.industry],
    ["顧客", p.client],
    ...(d ? ([["期間", d.period], ["役割", d.role]] as [string, string][]) : []),
    ...(d?.scale ? ([["体制", d.scale]] as [string, string][]) : []),
    ["技術", p.tech.join(" / ")],
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/projects/", label: "実績" }, { label: p.title }]}
        title={p.title}
        lead={p.excerpt ?? `${p.client}向けに開発した${p.title}です。`}
      />

      {h && <HighlightSections h={h} />}

      <Section label="案件の概要" title="基本情報">
        <dl className="grid grid-cols-[72px_1fr] border-t border-ink text-[15px] leading-[1.8] md:grid-cols-[140px_1fr]">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="border-b border-rule py-4 text-ink-2">{k}</dt>
              <dd className="border-b border-rule py-4">{v}</dd>
            </div>
          ))}
        </dl>
        {!d && (
          <div className="mt-10 bg-ai-soft px-5 py-6 md:px-8">
            <p className="text-[15px] leading-[1.9]">
              この案件の詳しい内容は、お問い合わせいただければ担当者からご説明します。
            </p>
            <Button asChild className="mt-4">
              <a href={`mailto:${company.email}?subject=${encodeURIComponent(`案件について：${p.title}`)}`}>
                この案件について問い合わせる
              </a>
            </Button>
          </div>
        )}
      </Section>

      {d && <DetailSections d={d} />}

      {related.length > 0 && (
        <Section
          label="関連する案件"
          title={`${p.industry}分野の案件`}
          aside={
            <Link href="/projects/" className="link-ai inline-flex min-h-11 items-center text-sm">
              実績一覧へ戻る
            </Link>
          }
        >
          <ul className="border-b border-rule">
            {related.map((r) => (
              <li key={r.slug} className="border-t border-rule">
                <Link
                  href={`/projects/${r.slug}/`}
                  className="grid gap-1 py-4 transition-colors hover:bg-ai-soft md:grid-cols-[1fr_200px] md:gap-6 md:px-2"
                >
                  <span className="text-[15px] leading-[1.6]">{r.title}</span>
                  <span className="text-[13px] text-ink-2">{r.client}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
