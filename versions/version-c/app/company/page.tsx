import type { Metadata } from "next";
import { CityClock } from "@/components/site/CityClock";
import { CityName } from "@/components/site/CityName";
import { EastAsiaMap } from "@/components/site/EastAsiaMap";
import { PageHeader } from "@/components/site/PageHeader";
import { offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "拠点",
  description: "株式会社チャイナネットワーク（東京本社）と杭州立盛軟件開発有限公司（杭州開発拠点）の会社情報。",
};

const clockNote = { tokyo: "日本時間", hangzhou: "中国時間（日本との時差1時間）" } as const;

export default function CompanyPage() {
  return (
    <>
      <PageHeader
        title="拠点"
        lead="東京の本社と杭州の開発拠点。時差1時間のふたつの拠点が、同じ案件をひとつのチームとして担当します。"
        crumbs={[{ label: "拠点" }]}
        texture={false}
      />

      {/* The two offices on one map, line drawn (no animation here) */}
      <div className="relative h-[180px] overflow-hidden md:h-[340px]">
        <div className="band-map">
          <EastAsiaMap arc="static" />
        </div>
      </div>

      <div className="wrap pb-16 md:pb-32">
        {offices.map((o) => (
          <section
            key={o.key}
            id={o.key}
            aria-labelledby={`office-${o.key}`}
            className="grid gap-8 border-t border-ink pt-8 pb-14 md:pb-20 lg:grid-cols-[5fr_7fr] lg:gap-12"
          >
            <div>
              <h2 id={`office-${o.key}`}>
                <CityName>{o.cityEn}</CityName>
                <span className="mt-4 block text-xl">{o.label}</span>
              </h2>
              <p className="mt-4 text-xl">
                <CityClock timeZone={o.timeZone} />
                <span className="ml-2 text-[13px] text-ink-2">{clockNote[o.key]}</span>
              </p>
            </div>
            <dl className="grid grid-cols-[5em_1fr] self-start border-t border-line text-[15px] leading-[1.8] md:grid-cols-[7em_1fr]">
              {o.rows.map(([k, v]) => (
                <div key={k} className="col-span-2 grid grid-cols-subgrid border-b border-line">
                  <dt className="py-4 text-ink-2">{k}</dt>
                  <dd className="min-w-0 py-4 [overflow-wrap:anywhere]">
                    {k === "メール" ? (
                      <a href={`mailto:${v}`} className="underline decoration-seiji decoration-2 underline-offset-6 hover:text-seiji">
                        {v}
                      </a>
                    ) : k === "Web" ? (
                      <a
                        href={`http://${v}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-seiji decoration-2 underline-offset-6 hover:text-seiji"
                      >
                        {v}
                      </a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
