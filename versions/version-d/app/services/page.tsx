import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import ContactBand from "@/components/site/ContactBand";
import { photos } from "@/lib/photos";
import { services, vision } from "@/lib/site";

export const metadata: Metadata = {
  title: "事業内容",
  description: `${services.map((s) => s.title).join("、")}。CNWの4つの事業をご紹介します。`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        en="Services"
        crumbs={[{ label: "事業" }]}
        title="事業内容"
        lead={vision.body}
        photo={photos.code}
      />

      {services.map((s, i) => (
        <Section
          key={s.slug}
          id={s.slug}
          en={s.en}
          label={`事業 ${i + 1}/${services.length}`}
          title={s.title}
          tone={i % 2 ? "pale" : "white"}
          className="scroll-mt-4"
        >
          <p className="max-w-[32em] text-[17px] leading-[1.8] font-medium">{s.lead}</p>
          <p className="mt-4 max-w-[40em] text-[15px] leading-[1.9] text-ink-2">{s.desc}</p>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
            <div>
              <h3 className="border-b-2 border-ai pb-3 text-sm text-ai">主な対応内容</h3>
              <ul>
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 border-b border-rule py-3 text-[15px] leading-[1.8]">
                    <span className="mt-[0.7em] size-1.5 flex-none rounded-full bg-ai" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="border-b-2 border-ai pb-3 text-sm text-ai">キーワード</h3>
              <div className="flex flex-wrap gap-2 pt-4">
                {s.tags.map((t) => (
                  <Badge
                    key={t}
                    variant="outline"
                    className="h-7 rounded-full border-rule bg-white px-3 text-[13px] font-normal"
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Section>
      ))}

      <ContactBand />
    </>
  );
}
