import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionHead } from "@/components/site/SectionHead";
import { company, message, offices, philosophy } from "@/lib/site";

export const metadata: Metadata = {
  title: "会社概要",
  description: "株式会社チャイナネットワークの代表メッセージ、理念「高質・高速・低価・創造」、6つの経営理念、会社概要。",
};

const overviewKeys = ["会社名", "英語名", "所在地", "代表者", "設立", "資本金"];

export default function AboutPage() {
  const tokyo = offices[0];
  const rows = tokyo.rows.filter(([k]) => overviewKeys.includes(k));

  return (
    <>
      <PageHeader
        title="会社概要"
        lead="1996年の設立から、東京と杭州の2拠点で通信・金融・行政のシステム開発を続けています。"
        crumbs={[{ label: "会社概要" }]}
      />

      {/* Message */}
      <section className="wrap border-t border-ink pt-10 pb-16 md:pb-32" aria-labelledby="about-message">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div>
            <h2 id="about-message" className="text-[clamp(24px,2.6vw,34px)] leading-[1.4]">
              代表メッセージ
            </h2>
            <p className="mt-4 text-sm text-ink-2">{company.representative}</p>
          </div>
          <div className="max-w-[40em] space-y-6 text-base leading-[1.9]">
            {message.map((m) => (
              <p key={m.slice(0, 12)}>{m}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Principle words */}
      <section className="wrap pb-16 md:pb-32" aria-labelledby="about-principle">
        <SectionHead id="about-principle" title="理念" />
        <ul className="mt-10 grid grid-cols-2 border-t border-ink md:grid-cols-4">
          {company.philosophyWords.map((w, i) => (
            <li
              key={w}
              className={
                "border-b border-line py-6 text-[clamp(40px,6vw,88px)] leading-none tracking-[0.04em] md:py-10" +
                (i % 2 === 1 ? " border-l pl-5 md:pl-6" : "") +
                (i === 2 ? " md:border-l md:pl-6" : "")
              }
            >
              {w}
            </li>
          ))}
        </ul>
      </section>

      {/* Six principles */}
      <section className="wrap pb-16 md:pb-32" aria-labelledby="about-policy">
        <SectionHead id="about-policy" title="経営理念" />
        <ul className="mt-10 grid border-t border-ink sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {philosophy.map((p) => (
            <li key={p.title} className="border-b border-line py-6">
              <h3 className="text-xl leading-[1.5]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.9] text-ink-2">{p.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Company overview */}
      <section className="wrap pb-16 md:pb-32" aria-labelledby="about-overview">
        <SectionHead id="about-overview" title="会社情報" link={{ href: "/company/", label: "拠点の詳細" }} />
        <dl className="mt-10 grid grid-cols-[6em_1fr] border-t border-ink text-[15px] leading-[1.8] md:grid-cols-[10em_1fr]">
          {rows.map(([k, v]) => (
            <div key={k} className="col-span-2 grid grid-cols-subgrid border-b border-line">
              <dt className="py-4 text-ink-2">{k}</dt>
              <dd className="py-4">{v}</dd>
            </div>
          ))}
          <div className="col-span-2 grid grid-cols-subgrid border-b border-line">
            <dt className="py-4 text-ink-2">開発拠点</dt>
            <dd className="py-4">
              <Link href="/company/" className="underline decoration-seiji decoration-2 underline-offset-6 hover:text-seiji">
                杭州立盛軟件開発有限公司
              </Link>
              （2000年設立）
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
