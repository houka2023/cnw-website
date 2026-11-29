import type { Metadata } from "next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionHead } from "@/components/site/SectionHead";
import { company, positions, requirements, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "採用情報",
  description: "株式会社チャイナネットワークの募集職種、求める技術、募集要項。",
};

export default function CareerPage() {
  const mail = `mailto:${company.email}?subject=${encodeURIComponent("採用応募")}`;

  return (
    <>
      <PageHeader
        title="採用情報"
        lead="共に成長し、お客様の課題解決に向き合えるメンバーを募集しています。"
        crumbs={[{ label: "採用情報" }]}
      />

      <section className="wrap pb-16 md:pb-32" aria-labelledby="career-positions">
        <SectionHead id="career-positions" title="募集職種" />
        <ul className="mt-10 grid border-t border-ink md:grid-cols-2 md:gap-x-8">
          {positions.map((p) => (
            <li key={p.title} className="border-b border-line py-6">
              <h3 className="text-xl leading-[1.5]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.9] text-ink-2">{p.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 md:pb-32" aria-labelledby="career-skills">
        <SectionHead id="career-skills" title="求める技術" />
        <p className="mt-4 max-w-[34em] text-[15px] leading-[1.9] text-ink-2">
          以下のいずれかの経験がある方を歓迎します。
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {skills.map((s) => (
            <li key={s}>
              <Badge variant="outline" className="h-8 rounded-[2px] border-line px-3 font-display text-sm font-normal">
                {s}
              </Badge>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 md:pb-32" aria-labelledby="career-terms">
        <SectionHead id="career-terms" title="募集要項" />
        <Accordion type="multiple" defaultValue={requirements.map(([k]) => k)} className="mt-10 border-t border-ink">
          {requirements.map(([k, v]) => (
            <AccordionItem key={k} value={k} className="border-line">
              <AccordionTrigger className="min-h-14 items-center rounded-none text-base font-bold hover:no-underline hover:text-seiji">
                {k}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-[1.9] text-ink-2">{v}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="wrap pb-16 md:pb-32" aria-labelledby="career-apply">
        <div className="grid gap-6 border-t border-ink pt-10 md:grid-cols-2">
          <h2 id="career-apply" className="text-[clamp(24px,2.6vw,34px)] leading-[1.4]">
            応募する
          </h2>
          <div>
            <p className="text-[15px] leading-[1.9] text-ink-2">
              履歴書・職務経歴書を添付し、件名を「採用応募」としてお送りください。
            </p>
            <a
              href={mail}
              className="mt-2 inline-block py-2 font-display text-[clamp(22px,2.6vw,34px)] tracking-[-0.02em] [font-stretch:112%] underline decoration-seiji decoration-2 underline-offset-8 transition-colors [overflow-wrap:anywhere] hover:text-seiji"
            >
              {company.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
