"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/site/LogoMark";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [...nav, { href: "/contact/", label: "お問い合わせ" }];

function isCurrent(pathname: string, href: string) {
  const strip = (p: string) => p.replace(/\/+$/, "") || "/";
  const path = strip(pathname);
  const target = strip(href);
  return path === target || path.startsWith(`${target}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="border-b border-line">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 font-display text-[22px] font-semibold tracking-[-0.02em] [font-stretch:112%]"
        >
          <LogoMark className="size-[30px] flex-none text-seiji" />
          China Network
        </Link>

        <nav aria-label="メインメニュー" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-bold">
            {links.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center border-b-2 border-transparent transition-colors hover:border-seiji",
                      current && "border-seiji"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Sheet>
          <SheetTrigger className="inline-flex min-h-11 items-center px-1 text-sm font-bold md:hidden">
            メニュー
          </SheetTrigger>
          <SheetContent side="right" className="w-[86%] gap-0 border-line bg-background p-0 shadow-none">
            <SheetTitle className="flex h-[72px] items-center gap-2.5 border-b border-line px-5 font-display text-[20px] font-semibold tracking-[-0.02em] [font-stretch:112%]">
              <LogoMark className="size-7 flex-none text-seiji" />
              China Network
            </SheetTitle>
            <nav aria-label="メインメニュー" className="px-5">
              <ul>
                {[{ href: "/", label: "トップ" }, ...links].map((item) => {
                  const current = item.href === "/" ? pathname.replace(/\/+$/, "") === "" : isCurrent(pathname, item.href);
                  return (
                    <li key={item.href} className="border-b border-line">
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          aria-current={current ? "page" : undefined}
                          className={cn(
                            "flex min-h-14 items-center text-lg transition-colors hover:text-seiji",
                            current && "font-bold text-seiji"
                          )}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
