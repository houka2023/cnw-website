import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import ContactBand from "@/components/site/ContactBand";
import { photos } from "@/lib/photos";
import { offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "拠点情報",
  description:
    "株式会社チャイナネットワーク（東京本社）と杭州立盛軟件開発有限公司（杭州開発拠点）の会社情報です。",
};

export default function CompanyPage() {
  return (
    <>
      <PageHeader
        en="Offices"
        crumbs={[{ label: "拠点" }]}
        title="東京と杭州、ふたつの拠点"
        lead="東京・練馬の本社と、2000年に設立した杭州の開発拠点が、ひとつのチームとして開発にあたります。"
        photo={photos.hangzhou}
        position="center 60%"
      />

      {offices.map((o, i) => (
        <Section
          key={o.key}
          id={o.key}
          en={o.cityEn}
          label={o.label}
          tone={i % 2 ? "pale" : "white"}
          aside={<p className="text-sm text-ink-2">{o.established}設立</p>}
        >
          <dl className="grid grid-cols-[72px_1fr] border-t-2 border-ai text-[15px] leading-[1.8] md:grid-cols-[140px_1fr]">
            {o.rows.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="border-b border-rule py-4 font-bold text-ai">{k}</dt>
                <dd className="min-w-0 border-b border-rule py-4 [overflow-wrap:anywhere]">
                  {k === "メール" ? (
                    <a href={`mailto:${v}`} className="link-ai">
                      {v}
                    </a>
                  ) : k === "Web" ? (
                    <a href={`http://${v}`} className="link-ai" rel="noopener noreferrer" target="_blank">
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
      ))}

      <ContactBand />
    </>
  );
}
