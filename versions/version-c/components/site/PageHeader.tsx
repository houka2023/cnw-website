import Link from "next/link";
import { Fragment } from "react";
import { EastAsiaMap } from "@/components/site/EastAsiaMap";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type Crumb = { href?: string; label: string };

export function PageHeader({
  title,
  lead,
  crumbs,
  texture = true,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  /** Faint map fragment at the right edge; off where the page shows the full map. */
  texture?: boolean;
}) {
  const trail: Crumb[] = [{ href: "/", label: "トップ" }, ...crumbs];

  return (
    <div className="relative overflow-hidden">
      {texture && (
        <div className="header-map">
          <EastAsiaMap samples={1600} dotSize={1} markers={false} />
        </div>
      )}
      <div className="wrap relative pt-6 pb-12 md:pb-16">
        <Breadcrumb>
          <BreadcrumbList className="text-[13px] text-ink-2">
            {trail.map((c, i) => (
              <Fragment key={c.label}>
                {i > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  {c.href && i < trail.length - 1 ? (
                    <BreadcrumbLink asChild>
                      <Link href={c.href} className="inline-flex min-h-11 items-center hover:text-seiji">
                        {c.label}
                      </Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage className="line-clamp-1">{c.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <BlurFade direction="up" offset={8} duration={0.5}>
          <h1 className="mt-8 max-w-[18em] text-[clamp(27px,3.9vw,52px)] leading-[1.4] tracking-[0.01em] md:mt-12">
            {title}
          </h1>
          {lead && <p className="mt-5 max-w-[34em] text-base leading-[1.9] text-ink-2">{lead}</p>}
        </BlurFade>
      </div>
    </div>
  );
}
