import { Button } from "@/components/ui/button";
import { company } from "@/lib/site";

export default function CtaBand({
  text = "開発のご相談は、メール1通から受け付けています。",
  subject = "開発のご相談",
}: {
  text?: string;
  subject?: string;
}) {
  return (
    <section className="relative z-10 bg-ai text-white">
      <div className="wrap flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <p className="text-[clamp(20px,2.6vw,30px)] leading-[1.5]">{text}</p>
        <Button asChild variant="inverse" size="lg">
          <a href={`mailto:${company.email}?subject=${encodeURIComponent(subject)}`}>
            {company.email} に送る
          </a>
        </Button>
      </div>
    </section>
  );
}
