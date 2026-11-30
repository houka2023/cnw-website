import Link from "next/link";
import { LogoMark } from "@/components/site/LogoMark";
import { company, nav, offices } from "@/lib/site";

// Light footer: the page ends as bright as it begins.
export default function Footer() {
  return (
    <footer className="border-t border-rule bg-pale">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1fr_1.6fr] md:gap-12 md:py-14">
        <div>
          <p className="flex items-center gap-2.5 text-[18px] font-bold text-ai-deep">
            <LogoMark className="size-[30px] flex-none text-ai" />
            China Network
          </p>
          <p className="mt-2 text-[13px] text-ink-2">{company.name}</p>
          <a href={`mailto:${company.email}`} className="link-ai mt-2 inline-flex min-h-11 items-center text-sm">
            {company.email}
          </a>
        </div>

        <div className="grid gap-8 text-[13px] leading-[1.8] text-ink-2 sm:grid-cols-2">
          {offices.map((o) => (
            <div key={o.key}>
              <p className="font-bold text-ink">{o.label}</p>
              <p className="mt-1">{o.rows.find(([k]) => k === "所在地")?.[1]}</p>
            </div>
          ))}
        </div>
      </div>

      <nav aria-label="フッターメニュー" className="border-t border-rule">
        <ul className="wrap flex flex-wrap gap-x-8 py-3 text-[13px] font-medium md:justify-center">
          {[{ href: "/", label: "ホーム" }, ...nav].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="link-grow inline-flex min-h-11 items-center hover:text-ai">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <p className="border-t border-rule bg-white px-5 py-4 text-center text-xs text-ink-2">
        © 1996–2026 {company.nameEn}
      </p>
    </footer>
  );
}
