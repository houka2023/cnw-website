import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap pt-16 pb-24 md:pt-24 md:pb-32">
      <p className="display-wide text-[clamp(56px,10vw,140px)] leading-none font-medium">404</p>
      <h1 className="mt-8 text-[clamp(26px,3vw,40px)] leading-[1.4]">ページが見つかりません。</h1>
      <p className="mt-4 max-w-[34em] text-base leading-[1.9] text-ink-2">
        URLが変わったか、ページが削除された可能性があります。トップページからお探しください。
      </p>
      <Link href="/" className="link-u mt-6">
        トップページへ戻る
      </Link>
    </section>
  );
}
