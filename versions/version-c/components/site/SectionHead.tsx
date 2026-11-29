import Link from "next/link";

export function SectionHead({
  title,
  link,
  id,
}: {
  title: string;
  link?: { href: string; label: string };
  id?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
      <h2 id={id} className="text-[clamp(24px,2.6vw,34px)] leading-[1.4]">
        {title}
      </h2>
      {link && (
        <Link href={link.href} className="link-u">
          {link.label}
        </Link>
      )}
    </div>
  );
}
