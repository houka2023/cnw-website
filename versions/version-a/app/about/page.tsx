import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import CtaBand from "@/components/site/CtaBand";
import { company, message, offices, philosophy } from "@/lib/site";

export const metadata: Metadata = {
  title: "会社概要・経営理念",
  description:
    "株式会社チャイナネットワーク（CNW）の代表メッセージ、理念「高質・高速・低価・創造」、6つの経営理念と会社概要です。",
};

const overviewKeys = ["会社名", "英語名", "所在地", "代表者", "設立", "資本金"];

export default function AboutPage() {
  const tokyo = offices.find((o) => o.key === "tokyo")!;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "会社概要" }]}
        title="会社概要・経営理念"
        lead="1996年の設立から築いてきた信頼と実績を財産に、「高質・高速・低価・創造」を理念として事業を続けています。"
      />

      <Section label="代表メッセージ" title="激変の時代に、技術で応える">
        <div className="prose-ja max-w-[40em]">
          {message.map((p) => (
            <p key={p.slice(0, 12)}>{p}</p>
          ))}
        </div>
        <p className="mt-10 border-t border-rule pt-6 text-sm">{company.representative}</p>
      </Section>

      <Section label="理念" title="4つの言葉">
        <p className="border-y border-ink py-8 text-[clamp(32px,5vw,64px)] leading-[1.25] font-normal tracking-[0.04em] md:py-12">
          {company.philosophyWords.join("・")}
        </p>
        <p className="mt-6 max-w-[40em] text-[15px] leading-[1.9] text-ink-2">
          設立以来、この4つの言葉を理念として、お客様のシステムづくりに取り組んでいます。
        </p>
      </Section>

      <Section label="経営理念" title="6つの経営理念">
        <ol className="border-b border-rule">
          {philosophy.map((item) => (
            <li
              key={item.title}
              className="grid gap-2 border-t border-rule py-7 md:grid-cols-[1fr_1.6fr] md:gap-8"
            >
              <h3 className="text-[20px] leading-[1.5] font-medium">{item.title}</h3>
              <p className="text-[15px] leading-[1.9] text-ink-2">{item.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="会社概要" title="東京本社">
        <dl className="grid grid-cols-[88px_1fr] border-t border-ink text-[15px] leading-[1.8] md:grid-cols-[160px_1fr]">
          {tokyo.rows
            .filter(([k]) => overviewKeys.includes(k))
            .map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="border-b border-rule py-4 text-ink-2">{k}</dt>
                <dd className="border-b border-rule py-4">{v}</dd>
              </div>
            ))}
        </dl>
      </Section>

      <CtaBand />
    </>
  );
}
