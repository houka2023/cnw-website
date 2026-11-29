import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import CtaBand from "@/components/site/CtaBand";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "事業内容",
  description:
    "システム設計・開発・保守、中国関係コンサルタント、ソフトウェアパッケージ販売、翻訳。CNWの4つの事業をご紹介します。",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "事業" }]}
        title="事業内容"
        lead="開発を中心に、日本と中国のあいだに立つ4つの事業を続けています。"
      />

      {services.map((s, i) => (
        <Section key={s.slug} id={s.slug} label={`事業 ${i + 1}/${services.length}`} title={s.title}>
          <p className="max-w-[30em] text-[clamp(19px,1.8vw,22px)] leading-[1.7]">{s.lead}</p>
          <p className="mt-6 max-w-[40em] text-[15px] leading-[1.9] text-ink-2">{s.desc}</p>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
            <div>
              <h3 className="border-b border-ink pb-3 text-sm font-semibold">主な対応内容</h3>
              <ul>
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 border-b border-rule py-3 text-[15px] leading-[1.8]">
                    <span className="mt-[0.7em] size-1.5 flex-none bg-ai" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="border-b border-ink pb-3 text-sm font-semibold">キーワード</h3>
              <div className="flex flex-wrap gap-2 pt-4">
                {s.tags.map((t) => (
                  <Badge key={t} variant="outline" className="h-7 border-rule px-2.5 text-[13px] font-normal">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Section>
      ))}

      <CtaBand />
    </>
  );
}
