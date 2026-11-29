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

export default function Header() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="border-b border-rule bg-background">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex min-h-11 items-center gap-2.5 py-2">
          <LogoMark className="size-7 flex-none text-ai" />
          <span className="flex items-baseline gap-3">
            <span className="text-[18px] font-semibold tracking-[-0.01em] whitespace-nowrap">
              China Network
            </span>
            <span className="hidden text-xs text-ink-2 lg:inline">{company.name}</span>
          </span>
        </Link>

        <nav aria-label="メインメニュー" className="hidden items-center gap-7 text-sm md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              className="link-grow py-2"
            >
              {item.label}
            </Link>
          ))}
          <Button asChild>
            <Link href="/contact/" aria-current={isCurrent(pathname, "/contact/") ? "page" : undefined}>
              お問い合わせ
            </Link>
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" className="-mr-3 md:hidden">
              メニュー
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85%] gap-0 shadow-none" aria-describedby={undefined}>
            <SheetHeader className="h-[72px] justify-center border-b border-rule px-5 py-0">
              <SheetTitle className="text-sm font-medium text-ink-2">メニュー</SheetTitle>
            </SheetHeader>
            <nav aria-label="メインメニュー" className="flex flex-col px-5">
              {[{ href: "/", label: "ホーム" }, ...nav, { href: "/contact/", label: "お問い合わせ" }].map((item) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className="flex min-h-14 items-center justify-between border-b border-rule text-base aria-[current=page]:text-ai"
                    >
                      {item.label}
                      {current && <span className="size-2.5 bg-ai" aria-hidden />}
                    </Link>
                  </SheetClose>
                );
              })}
            </nav>
            <div className="mt-auto px-5 pb-8 text-sm text-ink-2">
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
