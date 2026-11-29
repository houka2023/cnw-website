import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/site/PageHeader";
import { company } from "@/lib/site";
import { AiPillars } from "@/components/site/AiPillars";
import { DotPattern } from "@/components/ui/dot-pattern";
import { getProject, getProjectDetail, getProjectHighlight, projects, type ProjectDetail } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "実績" };
  return {
    title: `${p.title}（実績）`,
    description: p.excerpt ?? `${p.client}向けに担当した「${p.title}」の概要です。`,
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-ink py-10 md:py-14 lg:grid-cols-[4fr_8fr] lg:gap-12">
      <h2 className="text-[clamp(22px,2.2vw,28px)] leading-[1.4]">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((it) => (
        <li key={it} className="border-b border-line py-3 text-[15px] leading-[1.7]">
          {it}
        </li>
      ))}
    </ul>
  );
}

function DetailBody({ d }: { d: ProjectDetail }) {
  return (
    <>
      <Block title="背景">
        <div className="max-w-[40em] space-y-4 text-base leading-[1.9]">
          {d.background.map((t) => (
            <p key={t.slice(0, 16)}>{t}</p>
          ))}
        </div>
      </Block>

      <Block title="システム概要">
        <div className="max-w-[40em] space-y-4 text-base leading-[1.9]">
          {d.systemOverview.map((t) => (
            <p key={t.slice(0, 16)}>{t}</p>
          ))}
        </div>
      </Block>

      {d.evaluationModel && (
        <Block title="評価モデル">
          <p className="text-lg leading-[1.6]">{d.evaluationModel.title}</p>
          <p className="mt-2 max-w-[40em] text-[15px] leading-[1.9] text-ink-2">{d.evaluationModel.description}</p>
          <div className="mt-8 grid border-t border-line md:grid-cols-3">
            {d.evaluationModel.axes.map((axis, i) => (
              <div key={axis.name} className={"border-b border-line py-5 md:pr-5" + (i > 0 ? " md:border-l md:pl-5" : "")}>
                <h3 className="text-lg font-bold">{axis.name}</h3>
                <p className="mt-1 text-[13px] leading-[1.7] text-ink-2">{axis.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm leading-[1.6]">
                  {axis.metrics.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>
      )}

      {d.themes && (
        <Block title="対象テーマ">
          <ul className="flex flex-wrap gap-2">
            {d.themes.map((t) => (
              <li key={t}>
                <Badge variant="outline" className="h-8 rounded-[2px] border-line px-3 text-sm font-normal">
                  {t}
                </Badge>
              </li>
            ))}
          </ul>
        </Block>
      )}

      {d.features && (
        <Block title="主な機能">
          <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
            {d.features.map((f) => (
              <div key={f.category}>
                <h3 className="mb-3 text-base font-bold">{f.category}</h3>
                <RuledList items={f.items} />
              </div>
            ))}
          </div>
        </Block>
      )}

      {d.dataSources && (
        <Block title="データソース">
          <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
            {d.dataSources.map((s) => (
              <div key={s.name}>
                <h3 className="mb-3 text-base font-bold">{s.name}</h3>
                <RuledList items={s.items} />
              </div>
            ))}
          </div>
        </Block>
      )}

      {d.architecture && (
        <Block title="アーキテクチャ">
          <dl className="border-t border-line">
            {d.architecture.map((a) => (
              <div key={a.layer} className="grid gap-1 border-b border-line py-4 md:grid-cols-[12em_1fr] md:gap-6">
                <dt className="font-bold">{a.layer}</dt>
                <dd className="text-[15px] leading-[1.8] text-ink-2">{a.description}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}

      {d.cnwScope && (
        <Block title="CNWの担当範囲">
          <RuledList items={d.cnwScope} />
        </Block>
      )}

      {d.team && (
        <Block title="体制">
          <dl className="border-t border-line">
            {d.team.map((t) => (
              <div key={t.role} className="grid gap-1 border-b border-line py-4 md:grid-cols-[1fr_auto] md:gap-6">
                <dt>{t.role}</dt>
                <dd className="text-[15px] text-ink-2">{t.count}</dd>
              </div>
            ))}
          </dl>
        </Block>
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

  const meta: [string, string][] = [
    ["分野", p.industry],
    ["顧客", p.client],
    ...(d ? ([["期間", d.period], ["役割", d.role]] as [string, string][]) : []),
    ...(d?.scale ? ([["規模", d.scale]] as [string, string][]) : []),
    ["使用技術", (d?.tech ?? p.tech).join("、")],
  ];

  const mail = `mailto:${company.email}?subject=${encodeURIComponent(`実績について：${p.title}`)}`;

  return (
    <>
      <PageHeader
        title={p.title}
        lead={p.excerpt}
        crumbs={[{ href: "/projects/", label: "実績" }, { label: p.title }]}
      />

      {h && (
        <>
          {/* Overview-level showcase: selling points, the system, the AI roles */}
          <section className="on-dark relative overflow-hidden" aria-labelledby="highlight-title">
            <span aria-hidden className="pointer-events-none absolute top-0 right-0 h-[80%] w-[70%] md:w-[55%]">
              <DotPattern
                width={18}
                height={18}
                cr={1}
                className="text-white/10 [mask-image:radial-gradient(ellipse_at_top_right,#000_0%,transparent_65%)]"
              />
            </span>
            <div className="wrap relative py-14 md:py-20">
              <h2 id="highlight-title" className="text-[clamp(22px,2.2vw,28px)] leading-[1.4]">
                AIが見て、ロボットが測り、人が決める
              </h2>
              <div className="mt-8">
                <AiPillars pillars={h.pillars} />
              </div>
            </div>
          </section>

          <div className="wrap pt-6 md:pt-10">
            <Block title="どんなシステムか">
              <div className="max-w-[40em] space-y-5 text-base leading-[1.9]">
                {h.overview.map((t) => (
                  <p key={t.slice(0, 16)}>{t}</p>
                ))}
              </div>
            </Block>
            <Block title="AIにできること">
              <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-8">
                {h.aiRoles.map((r) => (
                  <li key={r.title} className="border-b border-line py-5">
                    <h3 className="text-lg leading-[1.5] font-bold">{r.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.9] text-ink-2">{r.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 rounded-[2px] bg-panel px-5 py-5 text-[15px] leading-[1.9] md:px-8">{h.note}</p>
            </Block>
          </div>
        </>
      )}

      <div className="wrap pb-16 md:pb-32">
        <dl className="grid grid-cols-[5em_1fr] border-t border-ink text-[15px] leading-[1.8] md:grid-cols-[8em_1fr]">
          {meta.map(([k, v]) => (
            <div key={k} className="col-span-2 grid grid-cols-subgrid border-b border-line">
              <dt className="py-4 text-ink-2">{k}</dt>
              <dd className="py-4">{v}</dd>
            </div>
          ))}
        </dl>

        {d ? (
          <div className="mt-16 md:mt-24">
            <DetailBody d={d} />
          </div>
        ) : (
          <div className="mt-12 max-w-[40em]">
            <p className="text-base leading-[1.9]">
              この案件の詳しい内容は、お問い合わせいただいた際に個別にご説明します。
            </p>
            <a href={mail} className="link-u mt-4">
              この案件について問い合わせる
            </a>
          </div>
        )}

        <div className="mt-12 border-t border-ink pt-6">
          <Link href="/projects/" className="link-u">
            実績一覧に戻る
          </Link>
        </div>
      </div>
    </>
  );
}
