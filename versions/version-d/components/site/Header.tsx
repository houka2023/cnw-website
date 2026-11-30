"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LogoMark } from "@/components/site/LogoMark";
import { company, nav } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  const p = pathname.replace(/\/$/, "") || "/";
  const h = href.replace(/\/$/, "") || "/";
  return h === "/" ? p === "/" : p === h || p.startsWith(`${h}/`);
}

// Sits on top of the photo band that opens every page, so it is white on transparent.
export default function Header() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="on-photo absolute inset-x-0 top-0 z-30 text-white">
      <div className="flex h-16 items-center justify-between gap-6 px-5 md:h-[84px] md:px-10">
        <Link href="/" className="flex min-h-11 items-center gap-2.5 py-2">
          <LogoMark className="size-[30px] flex-none" />
          <span className="flex items-baseline gap-3">
            <span className="text-[18px] font-bold whitespace-nowrap">China Network</span>
            <span className="hidden text-xs font-medium xl:inline">{company.name}</span>
          </span>
        </Link>

        <nav aria-label="メインメニュー" className="hidden items-center gap-7 text-sm font-medium md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              className="link-grow py-2.5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="-mr-3 px-3 text-white hover:bg-white/15 md:hidden"
            >
              メニュー
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85%] gap-0 shadow-none" aria-describedby={undefined}>
            <SheetHeader className="h-16 justify-center border-b border-rule px-5 py-0">
              <SheetTitle className="text-sm font-bold text-ai">メニュー</SheetTitle>
            </SheetHeader>
            <nav aria-label="メインメニュー" className="flex flex-col px-5">
              {[{ href: "/", label: "ホーム", en: "Home" }, ...nav].map((item) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className="flex min-h-14 items-center justify-between gap-4 border-b border-rule text-base font-medium aria-[current=page]:text-ai"
                    >
                      {item.label}
                      <span lang="en" className="en text-[15px] text-ai">
                        {item.en}
                      </span>
                    </Link>
                  </SheetClose>
                );
              })}
            </nav>
            <div className="mt-auto px-5 pb-8 text-sm">
              <a href={`mailto:${company.email}`} className="link-ai inline-flex min-h-11 items-center">
                {company.email}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
