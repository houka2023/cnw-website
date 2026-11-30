import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import ContactBand from "@/components/site/ContactBand";
import { photos } from "@/lib/photos";
import { company, message, offices, philosophy, vision } from "@/lib/site";

export const metadata: Metadata = {
  title: "会社概要・経営理念",
  description:
    "株式会社チャイナネットワーク（CNW）の代表メッセージ、理念「高質・高速・低価・創造」、6つの経営理念と会社概要です。",
};

const overviewKeys = ["会社名", "英語名", "所在地", "代表者", "設立", "資本金", "メール"];

export default function AboutPage() {
  const tokyo = offices.find((o) => o.key === "tokyo")!;

  return (
    <>
      <PageHeader
        en="Company"
        crumbs={[{ label: "会社概要" }]}
        title="会社概要・経営理念"
        lead="1996年の設立から築いてきた信頼と実績を財産に、「高質・高速・低価・創造」を理念として事業を続けています。"
        photo={photos.tokyo}
      />

      <Section en="Vision" label="私たちの目指す姿" title={vision.headline}>
        <p className="max-w-[40em] text-[16px] leading-[1.9] text-ink-2">{vision.body}</p>
      </Section>

      <Section en="Message" label="代表メッセージ" title="激変の時代に、技術で応える" tone="pale">
        <div className="prose-ja max-w-[40em]">
          {message.map((p) => (
            <p key={p.slice(0, 12)}>{p}</p>
          ))}
        </div>
        <p className="mt-10 border-t border-rule pt-6 text-sm font-medium">{company.representative}</p>
      </Section>

      <Section en="Philosophy" label="理念">
        <p className="border-y-2 border-ai py-8 text-[clamp(32px,5vw,60px)] leading-[1.25] font-bold tracking-[0.04em] text-ai md:py-10">
          {company.philosophyWords.join("・")}
        </p>
        <p className="mt-6 max-w-[40em] text-[15px] leading-[1.9] text-ink-2">
          設立以来、この4つの言葉を理念として、お客様のシステムづくりに取り組んでいます。
        </p>
      </Section>

      <Section en="Principles" label="経営理念" title="6つの経営理念" tone="pale">
        <ol className="border-b border-rule">
          {philosophy.map((item) => (
            <li key={item.title} className="grid gap-2 border-t border-rule py-6 md:grid-cols-[1fr_1.6fr] md:gap-8">
              <h3 className="text-[18px] leading-[1.6] text-ai-deep">{item.title}</h3>
              <p className="text-[15px] leading-[1.9] text-ink-2">{item.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section en="Profile" label="会社概要" title="東京本社">
        <dl className="grid grid-cols-[88px_1fr] border-t-2 border-ai text-[15px] leading-[1.8] md:grid-cols-[160px_1fr]">
          {tokyo.rows
            .filter(([k]) => overviewKeys.includes(k))
            .map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="border-b border-rule py-4 font-bold text-ai">{k}</dt>
                <dd className="min-w-0 border-b border-rule py-4 [overflow-wrap:anywhere]">
                  {k === "メール" ? (
                    <a href={`mailto:${v}`} className="link-ai">
                      {v}
                    </a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
        </dl>
      </Section>

      <ContactBand />
    </>
  );
}
