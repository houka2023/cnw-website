import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/site/PageHeader";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "事業",
  description: "システム設計・開発・保守、中国関係コンサルタント、ソフトウェアパッケージ販売、翻訳。CNWの4つの事業。",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="事業"
        lead="開発を中心に、日本と中国のあいだに立つ4つの事業を続けています。東京と杭州の両拠点が同じ案件を担当します。"
        crumbs={[{ label: "事業" }]}
      />

      <div className="wrap pb-16 md:pb-32">
        {services.map((s) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`svc-${s.slug}`}
            className="grid scroll-mt-6 gap-6 border-t border-ink py-10 md:py-14 lg:grid-cols-[5fr_7fr] lg:gap-12"
          >
            <div>
              <h2 id={`svc-${s.slug}`} className="text-[clamp(24px,2.6vw,34px)] leading-[1.4]">
                {s.title}
              </h2>
              <p className="mt-4 max-w-[24em] text-base leading-[1.9]">{s.lead}</p>
            </div>
            <div>
              <p className="max-w-[40em] text-[15px] leading-[1.9] text-ink-2">{s.desc}</p>
              <ul className="mt-6 border-t border-line">
                {s.bullets.map((b) => (
                  <li key={b} className="border-b border-line py-3 text-[15px] leading-[1.7]">
                    {b}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="関連する技術・領域">
                {s.tags.map((t) => (
                  <li key={t}>
                    <Badge variant="outline" className="h-7 rounded-[2px] border-line px-2.5 text-[13px] font-normal">
                      {t}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <div className="grid gap-6 border-t border-ink pt-10 md:grid-cols-2">
          <p className="text-[clamp(20px,2vw,26px)] leading-[1.5]">
            どの事業も、まずはメールでご相談ください。
          </p>
          <div className="flex flex-wrap gap-x-8 md:justify-end">
            <Link href="/projects/" className="link-u">
              これまでの実績
            </Link>
            <Link href="/contact/" className="link-u">
              お問い合わせ
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
