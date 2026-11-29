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
import { offices, services } from "@/lib/site";
import { getProject, projects } from "@/lib/projects";

const ledgerSlugs = [
  "municipal-visualization",
  "finance-loan-decision",
  "telecom-transmission-alarm",
  "gov-e-application",
  "finance-next-core",
];

const previewSlugs = [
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

export default function Home() {
  const ledger = ledgerSlugs.map((s) => getProject(s)!);
  const preview = previewSlugs.map((s) => getProject(s)!);

  return (
    <>
      {/* Hero: headline + 実績台帳 */}
      <section>
        <div className="wrap grid gap-y-14 py-16 md:grid-cols-12 md:gap-x-8 md:py-24">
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
            <div className="text-[13px]">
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

      <Section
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
              <TableRow key={p.slug} className="border-rule hover:bg-ai-soft">
                <TableCell className="px-0 py-4 align-top font-medium text-ai">{p.industry}</TableCell>
                <TableCell className="px-3 py-4 align-top whitespace-normal">
                  <Link href={`/projects/${p.slug}/`} className="hover:text-ai hover:underline hover:underline-offset-4">
                    {p.title}
                  </Link>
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
