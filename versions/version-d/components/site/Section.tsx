import { cn } from "@/lib/utils";

// Section heading: condensed English label over a small Japanese label.
export function SectionHead({
  en,
  label,
  as: Tag = "h2",
  className,
}: {
  en: string;
  label: string;
  as?: "h2" | "h3" | "p";
  className?: string;
}) {
  return (
    <Tag className={cn("text-ai", className)}>
      <span lang="en" className="en block text-[30px] leading-[1.1]">
        {en}
      </span>
      <span className="mt-1.5 block text-[13px] leading-[1.6] font-bold">{label}</span>
    </Tag>
  );
}

const tones = {
  white: "bg-white",
  pale: "bg-pale",
  mist: "bg-mist",
};

// Heading rail (220px) on the left, body on the right. Stacks on phones.
export default function Section({
  en,
  label,
  title,
  aside,
  children,
  tone = "white",
  className,
  id,
}: {
  en: string;
  label: string;
  /** A short statement that opens the body */
  title?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn(tones[tone], className)}>
      <div className="wrap grid gap-y-7 py-14 md:grid-cols-[220px_1fr] md:gap-x-10 md:py-[88px]">
        <div>
          <SectionHead en={en} label={label} />
          {aside && <div className="mt-5">{aside}</div>}
        </div>
        <div className="min-w-0">
          {title && (
            <p className="mb-6 text-[clamp(20px,2.2vw,26px)] leading-[1.6] font-bold text-ai-deep">{title}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
