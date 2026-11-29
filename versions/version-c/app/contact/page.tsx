import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/PageHeader";
import { company, offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "開発のご相談、お見積もり、採用への応募はメールで受け付けています。",
};

const include = [
  "会社名とご担当者のお名前",
  "ご相談の種類（開発、中国関係のコンサルティング、パッケージ、翻訳、採用など）",
  "内容の概要と、ご希望の時期（わかる範囲で構いません）",
];

export default function ContactPage() {
  const mail = `mailto:${company.email}?subject=${encodeURIComponent("お問い合わせ")}`;

  return (
    <>
      <PageHeader
        title="お問い合わせ"
        lead="開発のご相談、お見積もり、採用への応募は、メールで受け付けています。営業時間内に確認し、ご返信します。"
        crumbs={[{ label: "お問い合わせ" }]}
      />

      <section className="wrap pb-16 md:pb-24" aria-labelledby="contact-mail">
        <div className="grid gap-8 border-t border-ink pt-10 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div>
            <h2 id="contact-mail" className="text-[clamp(24px,2.6vw,34px)] leading-[1.4]">
              メールで相談する
            </h2>
            <a
              href={mail}
              className="mt-4 inline-block py-2 font-display text-[clamp(24px,3.2vw,44px)] tracking-[-0.02em] [font-stretch:112%] underline decoration-seiji decoration-2 underline-offset-8 transition-colors [overflow-wrap:anywhere] hover:text-seiji"
            >
              {company.email}
            </a>
            <div className="mt-8">
              <Button asChild className="h-12 rounded-[2px] px-6 text-[15px] font-bold hover:bg-ink">
                <a href={mail}>メールを作成する</a>
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold">メールに書いていただきたいこと</h3>
            <ul className="mt-4 border-t border-line">
              {include.map((i) => (
                <li key={i} className="border-b border-line py-3 text-[15px] leading-[1.8]">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap pb-16 md:pb-32" aria-labelledby="contact-offices">
        <h2 id="contact-offices" className="text-[clamp(24px,2.6vw,34px)] leading-[1.4]">
          所在地
        </h2>
        <div className="mt-8 grid border-t border-ink md:grid-cols-2">
          {offices.map((o, i) => (
            <div
              key={o.key}
              className={"border-b border-line py-6" + (i > 0 ? " md:border-b-0 md:border-l md:pl-6" : " md:border-b-0 md:pr-6")}
            >
              <h3 className="text-xl">{o.label}</h3>
              <p className="mt-3 text-[15px] leading-[1.9] text-ink-2">
                {o.rows.find(([k]) => k === "会社名")?.[1]}
                <br />
                {o.rows.find(([k]) => k === "所在地")?.[1]}
              </p>
              {o.key === "hangzhou" && (
                <a
                  href="http://www.hzlssd.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-u mt-1 font-display font-normal"
                >
                  www.hzlssd.com
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
