import { Fragment } from "react";
import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import LedgerGrid from "@/components/site/LedgerGrid";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type Crumb = { href?: string; label: string };

export default function PageHeader({
  title,
  lead,
  crumbs,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden">
      <LedgerGrid mask="radial-gradient(ellipse 70% 120% at 100% 0%, #000 25%, transparent 75%)" />
      <div className="wrap relative pt-6 pb-16 md:pt-8 md:pb-24">
        <Breadcrumb>
          <BreadcrumbList className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-2">
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/" className="inline-flex min-h-11 items-center hover:text-ai">
                  ホーム
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.map((c) => (
              <Fragment key={c.label}>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {c.href ? (
                    <BreadcrumbLink asChild>
                      <Link href={c.href} className="inline-flex min-h-11 items-center hover:text-ai">
                        {c.label}
                      </Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage className="line-clamp-1 text-ink">{c.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>

        <BlurFade delay={0.05} offset={10} duration={0.5}>
          <h1 className="mt-8 max-w-[22em] text-[clamp(28px,3.6vw,46px)] leading-[1.35] font-normal tracking-[0.01em] md:mt-12">
            {title}
          </h1>
        </BlurFade>
        {lead && (
          <BlurFade delay={0.15} offset={10} duration={0.5}>
            <p className="mt-6 max-w-[36em] text-base leading-[1.9] text-ink-2">{lead}</p>
          </BlurFade>
        )}
      </div>
    </section>
  );
}
