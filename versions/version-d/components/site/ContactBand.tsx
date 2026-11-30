import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHead } from "@/components/site/Section";
import { company } from "@/lib/site";

// Closing band on every page: heading, mail address, link to the contact page.
export default function ContactBand({
  text = "メールでのお問い合わせ",
  subject = "開発のご相談",
}: {
  text?: string;
  subject?: string;
}) {
  return (
    <section className="bg-mist">
      <div className="wrap flex flex-col items-start gap-x-14 gap-y-6 py-12 md:flex-row md:flex-wrap md:items-center md:justify-center md:py-14">
        <SectionHead en="Contact" label="お問い合わせ" />
        <div className="min-w-0">
          <p className="text-xs text-ink-2">{text}</p>
          <a
            href={`mailto:${company.email}?subject=${encodeURIComponent(subject)}`}
            className="inline-flex min-h-11 items-center font-en text-[clamp(28px,3vw,34px)] leading-[1.2] font-semibold tracking-[0.02em] [overflow-wrap:anywhere] text-ai-deep underline-offset-[6px] hover:underline"
          >
            {company.email}
          </a>
        </div>
        <Button asChild>
          <Link href="/contact/">お問い合わせページへ</Link>
        </Button>
      </div>
    </section>
  );
}
