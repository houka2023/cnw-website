import { cn } from "@/lib/utils";

// Ledger section: full-width top rule, label rail (3 cols) + body (9 cols).
export default function Section({
  label,
  title,
  aside,
  children,
  className,
  id,
  background,
}: {
  label: string;
  title?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Decorative layer (e.g. a LedgerGrid) painted behind the content */
  background?: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("border-t border-rule", background && "relative overflow-hidden", className)}>
      {background}
      <div className="wrap relative grid gap-y-8 py-16 md:grid-cols-12 md:gap-x-8 md:py-24">
        <div className="md:col-span-3">
          <span className="tag">{label}</span>
          {title && (
            <h2 className="mt-4 text-[clamp(22px,2.2vw,28px)] leading-[1.45] font-medium">{title}</h2>
          )}
          {aside && <div className="mt-6">{aside}</div>}
        </div>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
