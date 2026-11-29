import { LogoMark } from "@/components/site/LogoMark";
import Link from "next/link";
import { company, nav, offices } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-rule bg-background">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <p className="flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.01em]">
            <LogoMark className="size-7 flex-none text-ai" />
            China Network
          </p>
          <p className="mt-1 text-[13px] text-ink-2">{company.name}</p>
        </div>

        <div className="grid gap-8 text-[13px] leading-[1.8] text-ink-2 sm:grid-cols-2 md:col-span-6">
          {offices.map((o) => (
            <div key={o.key}>
              <p className="font-medium text-ink">{o.label}</p>
              <p className="mt-1">{o.rows.find(([k]) => k === "所在地")?.[1]}</p>
            </div>
          ))}
        </div>

        <nav aria-label="フッターメニュー" className="md:col-span-3">
          <ul className="grid grid-cols-2 gap-x-6 text-sm">
            {[...nav, { href: "/contact/", label: "お問い合わせ" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-grow inline-flex min-h-11 items-center">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5 text-xs text-ink-2">
          <a href={`mailto:${company.email}`} className="link-ai inline-flex min-h-11 items-center">
            {company.email}
          </a>
          <span>© 1996–2026 {company.nameEn}</span>
        </div>
      </div>
    </footer>
  );
}
