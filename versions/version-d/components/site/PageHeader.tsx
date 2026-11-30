import { Fragment } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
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

// Photo band that opens every inner page: big English label, Japanese title under it.
export default function PageHeader({
  en,
  title,
  lead,
  crumbs,
  photo,
  position = "center",
}: {
  en: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  photo: StaticImageData;
  /** object-position for the photo */
  position?: string;
}) {
  return (
    <>
      <section className="on-photo relative isolate overflow-hidden bg-ai-deep text-white">
        <Image
          src={photo}
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: position }}
        />
        <div className="photo-veil absolute inset-0 -z-10" />
        <div className="photo-text wrap pt-[112px] pb-12 md:pt-[156px] md:pb-[72px]">
          <BlurFade delay={0.05} offset={10} duration={0.5}>
            <p lang="en" className="en text-[clamp(44px,6.4vw,84px)] leading-none">
              {en}
            </p>
            <h1 className="mt-3 max-w-[30em] text-[clamp(18px,2.2vw,26px)] leading-[1.5]">{title}</h1>
          </BlurFade>
          {lead && (
            <BlurFade delay={0.15} offset={10} duration={0.5}>
              <p className="mt-4 max-w-[38em] text-[15px] leading-[1.9] font-medium">{lead}</p>
            </BlurFade>
          )}
        </div>
      </section>

      <div className="border-b border-rule">
        <Breadcrumb className="wrap">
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
      </div>
    </>
  );
}
