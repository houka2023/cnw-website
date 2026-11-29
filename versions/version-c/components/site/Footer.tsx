import Link from "next/link";
import { DotPattern } from "@/components/ui/dot-pattern";
import { company, nav, offices } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink">
      <span aria-hidden className="pointer-events-none absolute top-0 left-0 h-56 w-full md:w-1/2">
        <DotPattern
          width={16}
          height={16}
          cr={1}
          className="text-ink/10 [mask-image:radial-gradient(ellipse_at_top_left,#000_0%,transparent_60%)]"
        />
      </span>
      <div className="wrap relative grid gap-10 pt-12 pb-8 md:grid-cols-2 md:gap-8">
        <div>
          <p className="text-[13px] text-ink-2">開発のご相談・お見積もり</p>
          <a
            href={`mailto:${company.email}`}
            className="mt-1 inline-block py-2 font-display text-[clamp(22px,2.6vw,34px)] tracking-[-0.02em] [font-stretch:112%] underline decoration-seiji decoration-2 underline-offset-8 transition-colors [overflow-wrap:anywhere] hover:text-seiji"
          >
            {company.email}
          </a>
        </div>
        <div className="grid gap-6 text-[13px] leading-[1.9] text-ink-2 sm:grid-cols-2">
          {offices.map((o) => (
            <p key={o.key}>
              <span className="font-bold text-ink">{o.label}</span>
              <br />
              {o.rows.find(([k]) => k === "会社名")?.[1]}
              <br />
              {o.rows.find(([k]) => k === "所在地")?.[1]}
            </p>
          ))}
        </div>
        <nav aria-label="フッターメニュー" className="md:col-span-2">
          <ul className="flex flex-wrap gap-x-6 border-t border-line pt-4 text-[13px] font-bold">
            {[...nav, { href: "/contact/", label: "お問い合わせ" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-seiji">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <small className="text-xs text-ink-2 md:col-span-2">© 1996–2026 {company.nameEn}</small>
      </div>
    </footer>
  );
}
