import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import { company, offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "開発のご相談・お見積もり・採用への応募は、メールで受け付けています。",
};

const include = [
  "会社名とご担当者のお名前",
  "ご相談の内容（開発・コンサルタント・パッケージ・翻訳など）",
  "希望の時期とおおよその予算（決まっていれば）",
  "折り返しの連絡先",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "お問い合わせ" }]}
        title="お問い合わせ"
        lead="開発のご相談、お見積もり、採用への応募まで、メールで受け付けています。内容を確認のうえ、担当者からご連絡します。"
      />

      <Section label="メール" title="メールで相談する">
        <a
          href={`mailto:${company.email}`}
          className="block border-y border-ink py-8 text-[clamp(26px,4.4vw,52px)] leading-[1.2] font-normal tracking-[-0.01em] [overflow-wrap:anywhere] text-ai transition-colors hover:text-ink md:py-10"
        >
          {company.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={`mailto:${company.email}?subject=${encodeURIComponent("開発のご相談")}`}>開発の相談を送る</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`mailto:${company.email}?subject=${encodeURIComponent("採用への応募")}`}>採用に応募する</a>
          </Button>
        </div>
      </Section>

      <Section label="書いていただきたいこと" title="メールに含める内容">
        <ul className="border-b border-rule">
          {include.map((it) => (
            <li key={it} className="flex gap-3 border-t border-rule py-4 text-[15px] leading-[1.8]">
              <span className="mt-[0.7em] size-1.5 flex-none bg-ai" aria-hidden />
              {it}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="所在地" title="東京と杭州">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          {offices.map((o) => (
            <div key={o.key}>
              <h3 className="border-b border-ink pb-3 text-[20px] font-medium">{o.label}</h3>
              <dl className="grid grid-cols-[72px_1fr] text-sm leading-[1.8]">
                {o.rows
                  .filter(([k]) => ["会社名", "所在地", "電話"].includes(k))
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
    </>
  );
}
