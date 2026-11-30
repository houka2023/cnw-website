import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import { photos } from "@/lib/photos";
import { company, offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "開発のご相談・お見積もり・採用への応募は、メールで受け付けています。",
};

const include = [
  "会社名とご担当者のお名前",
  "ご相談の内容（開発・コンサルタント・パッケージや機器・翻訳など）",
  "希望の時期とおおよその予算（決まっていれば）",
  "折り返しの連絡先",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        en="Contact"
        crumbs={[{ label: "お問い合わせ" }]}
        title="お問い合わせ"
        lead="開発のご相談、お見積もり、採用への応募まで、メールで受け付けています。内容を確認のうえ、担当者からご連絡します。"
        photo={photos.tokyoAerial}
        position="center 70%"
      />

      <Section en="Email" label="メール" title="メールで相談する">
        <a
          href={`mailto:${company.email}`}
          className="block border-y-2 border-ai py-7 font-en text-[clamp(32px,5vw,60px)] leading-[1.2] font-semibold tracking-[0.02em] [overflow-wrap:anywhere] text-ai transition-colors hover:text-ai-deep md:py-9"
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

      <Section en="Checklist" label="書いていただきたいこと" title="メールに含める内容" tone="pale">
        <ul className="border-b border-rule">
          {include.map((it) => (
            <li key={it} className="flex gap-3 border-t border-rule py-4 text-[15px] leading-[1.8]">
              <span className="mt-[0.7em] size-1.5 flex-none rounded-full bg-ai" aria-hidden />
              {it}
            </li>
          ))}
        </ul>
      </Section>

      <Section en="Offices" label="所在地" title="東京と杭州">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
          {offices.map((o) => (
            <div key={o.key}>
              <h3 className="border-b-2 border-ai pb-3 text-[18px] text-ai-deep">{o.label}</h3>
              <dl className="grid grid-cols-[72px_1fr] text-sm leading-[1.8]">
                {o.rows
                  .filter(([k]) => ["会社名", "所在地", "電話"].includes(k))
                  .map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="border-b border-rule py-2.5 font-bold text-ai">{k}</dt>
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
