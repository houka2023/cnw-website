import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Section from "@/components/site/Section";
import CtaBand from "@/components/site/CtaBand";
import AiTag from "@/components/site/AiTag";
import LedgerGrid from "@/components/site/LedgerGrid";
import { offices, services } from "@/lib/site";
import { getProject, getProjectDetail, projects } from "@/lib/projects";

const ledgerSlugs = [
  "rail-wheelset-ai-inspection",
  "municipal-visualization",
  "finance-loan-decision",
  "telecom-transmission-alarm",
  "gov-e-application",
];

const previewSlugs = [
  "rail-wheelset-ai-inspection",
  "municipal-visualization",
  "telecom-transmission-mgmt",
  "broadcast-news-support",
  "finance-loan-support",
  "finance-telephone-banking",
  "gov-doc-mgmt",
  "gov-regional-bureau",
  "logistics-rfid",
];

const officeSummaryKeys = ["会社名", "所在地", "設立", "資本金"];

// Grid fades out toward the headline so its contrast is untouched
const heroMask = "radial-gradient(ellipse 95% 130% at 100% 0%, #000 35%, rgba(0,0,0,0.35) 70%, transparent 95%)";
const bandMask = "linear-gradient(to left, #000 10%, transparent 75%)";
const surfaceMask = "linear-gradient(to left, #000 0%, transparent 55%)";

export default function Home() {
  const ledger = ledgerSlugs.map((s) => getProject(s)!);
  const preview = previewSlugs.map((s) => getProject(s)!);
  const featured = getProjectDetail("municipal-visualization")!;

  return (
    <>
      {/* Hero: headline + 実績台帳 */}
      <section className="relative overflow-hidden">
        <LedgerGrid animated tone="hero" mask={heroMask} />
        <div className="wrap relative grid gap-y-14 py-16 md:grid-cols-12 md:gap-x-8 md:py-24">
          <div className="md:col-span-7">
            <BlurFade delay={0} offset={8} duration={0.5}>
              <span className="tag">1996年設立　東京・杭州</span>
            </BlurFade>
            <BlurFade delay={0.08} offset={10} duration={0.6}>
              <h1 className="mt-6 text-[clamp(30px,4.2vw,54px)] leading-[1.32] font-normal tracking-[0.01em]">
                通信・金融・行政の基幹システムを、1996年から作り続けています。
              </h1>
            </BlurFade>
            <BlurFade delay={0.2} offset={10} duration={0.6}>
              <p className="mt-6 max-w-[32em] text-base leading-[1.9] text-ink-2">
                東京・練馬の本社と中国・杭州の開発拠点がひとつのチームとして、要件定義から保守までを担当します。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/projects/">実績を見る</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/contact/">開発の相談をする</Link>
                </Button>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={0.3} offset={10} duration={0.6} className="self-end md:col-span-4 md:col-start-9">
            <div className="border border-rule bg-background p-5 text-[13px] md:p-6">
              <div className="flex items-baseline justify-between border-b border-ink pb-3">
                <h2 className="text-sm font-semibold">実績台帳</h2>
                <span className="text-ink-2">全{projects.length}件より抜粋</span>
              </div>
              <ul>
                {ledger.map((p) => (
                  <li key={p.slug} className="border-b border-rule">
                    <Link
                      href={`/projects/${p.slug}/`}
                      className="grid grid-cols-[44px_1fr] gap-3 py-3 transition-colors hover:bg-ai-soft"
                    >
                      <span className="font-medium text-ai">{p.industry}</span>
                      <span className="leading-[1.6]">
                        {p.title}
                        {p.ai && <AiTag />}
                        <span className="mt-0.5 block text-xs text-ink-2">{p.client}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/projects/" className="link-ai mt-2 inline-flex min-h-11 items-center">
                {projects.length}件すべてを見る
              </Link>
            </div>
          </BlurFade>
        </div>
      </section>

      <Section
        label="事業"
        title="4つの事業"
        aside={
          <Link href="/services/" className="link-ai inline-flex min-h-11 items-center text-sm">
            事業の詳細
          </Link>
        }
      >
        <ul className="border-b border-rule">
          {services.map((s) => (
            <li key={s.slug} className="grid gap-2 border-t border-rule py-7 md:grid-cols-[1fr_1.3fr] md:gap-8">
              <h3 className="text-[20px] leading-[1.5] font-medium">{s.title}</h3>
              <p className="text-[15px] leading-[1.9] text-ink-2">{s.lead}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The one dark band: featured case */}
      <section className="relative z-10 overflow-hidden bg-ai-deep text-white">
        <LedgerGrid tone="white" span="full" mask={bandMask} />
        <div className="wrap relative grid gap-y-8 py-16 md:grid-cols-12 md:gap-x-8 md:py-24">
          <div className="md:col-span-3">
            <span className="tag text-white/70 before:bg-white">注目の案件</span>
            <p className="mt-4 text-sm leading-[1.8] text-white/70">
              {featured.industry}　{featured.client}
              <br />
              {featured.period}
            </p>
          </div>
          <div className="min-w-0 md:col-span-9">
            <h2 className="text-[clamp(24px,2.8vw,36px)] leading-[1.45] font-normal">{featured.title}</h2>
            <p className="mt-5 max-w-[40em] text-[15px] leading-[1.9] text-white/80">{featured.excerpt}</p>
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-3">
              {featured.evaluationModel!.axes.map((a) => (
                <li key={a.name} className="border-t border-white/30 py-4">
                  <h3 className="text-[17px] font-medium">{a.name}</h3>
                  <p className="mt-1 text-[13px] leading-[1.8] text-white/70">
                    {a.metrics.slice(0, 2).join("、")}など{a.metrics.length}指標
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href={`/projects/${featured.slug}/`}
              className="mt-6 inline-flex min-h-11 items-center font-medium text-white underline decoration-white/50 underline-offset-[6px] transition-colors hover:decoration-white"
            >
              案件の詳細を見る
            </Link>
          </div>
        </div>
      </section>

      <Section
        className="relative z-10 border-t-0 bg-ai-soft"
        background={<LedgerGrid mask={surfaceMask} />}
        label="実績"
        title="主な実績"
        aside={
          <>
            <p className="text-sm leading-[1.9] text-ink-2">
              通信・金融・行政を中心に、これまで{projects.length}件のシステム開発に携わってきました。
            </p>
            <Link href="/projects/" className="link-ai mt-2 inline-flex min-h-11 items-center text-sm">
              実績一覧へ
            </Link>
          </>
        }
      >
        <Table className="text-[14px]">
          <TableHeader>
            <TableRow className="border-ink hover:bg-transparent">
              <TableHead className="w-14 px-0 text-ink-2 md:w-20">分野</TableHead>
              <TableHead className="px-3 text-ink-2">案件</TableHead>
              <TableHead className="hidden px-0 text-ink-2 sm:table-cell">顧客</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {preview.map((p) => (
              <TableRow key={p.slug} className="border-rule hover:bg-background">
                <TableCell className="px-0 py-4 align-top font-medium text-ai">{p.industry}</TableCell>
                <TableCell className="px-3 py-4 align-top whitespace-normal">
                  <Link href={`/projects/${p.slug}/`} className="hover:text-ai hover:underline hover:underline-offset-4">
                    {p.title}
                  </Link>
                  {p.ai && <AiTag />}
                  <span className="mt-0.5 block text-xs text-ink-2 sm:hidden">{p.client}</span>
                </TableCell>
                <TableCell className="hidden px-0 py-4 align-top whitespace-normal text-ink-2 sm:table-cell">
                  {p.client}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section
        label="拠点"
        title="東京と杭州"
        aside={
          <Link href="/company/" className="link-ai inline-flex min-h-11 items-center text-sm">
            拠点情報の詳細
          </Link>
        }
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          {offices.map((o) => (
            <div key={o.key}>
              <h3 className="border-b border-ink pb-3 text-[20px] font-medium">{o.label}</h3>
              <dl className="grid grid-cols-[72px_1fr] text-sm leading-[1.8]">
                {o.rows
                  .filter(([k]) => officeSummaryKeys.includes(k))
                  .map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="border-b border-rule py-2.5 text-ink-2">{k}</dt>
                      <dd className="border-b border-rule py-2.5">{v}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
