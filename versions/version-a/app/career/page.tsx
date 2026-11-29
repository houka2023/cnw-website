import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import CtaBand from "@/components/site/CtaBand";
import { positions, requirements, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "採用情報",
  description: "株式会社チャイナネットワークの採用情報です。プロジェクトリーダー、SE、プログラマー、営業管理を募集しています。",
};

export default function CareerPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "採用" }]}
        title="採用情報"
        lead="通信・金融・行政のシステム開発に、一緒に取り組むメンバーを募集しています。"
      />

      <Section label="募集職種" title="4つの職種">
        <ul className="border-b border-rule">
          {positions.map((p) => (
            <li key={p.title} className="grid gap-2 border-t border-rule py-7 md:grid-cols-[1fr_1.4fr] md:gap-8">
              <h3 className="text-[20px] leading-[1.5] font-medium">{p.title}</h3>
              <p className="text-[15px] leading-[1.9] text-ink-2">{p.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="技術" title="活かせる経験">
        <p className="max-w-[40em] text-[15px] leading-[1.9] text-ink-2">
          次のいずれかの経験がある方を歓迎します。
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {skills.map((s) => (
            <Badge key={s} variant="outline" className="h-8 border-rule px-3 text-[14px] font-normal">
              {s}
            </Badge>
          ))}
        </div>
      </Section>

      <Section label="募集要項" title="条件と応募方法">
        <Accordion type="multiple" defaultValue={requirements.map(([k]) => k)} className="border-t border-ink">
          {requirements.map(([k, v]) => (
            <AccordionItem key={k} value={k} className="border-b border-rule">
              <AccordionTrigger className="min-h-14 items-center rounded-none py-4 text-[16px] font-medium hover:no-underline hover:text-ai">
                {k}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-[1.9] text-ink-2">{v}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <CtaBand text="応募・ご質問は、メールで受け付けています。" subject="採用への応募" />
    </>
  );
}
