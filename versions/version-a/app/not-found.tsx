import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section>
      <div className="wrap py-24 md:py-32">
        <span className="tag">404</span>
        <h1 className="mt-6 text-[clamp(28px,3.6vw,46px)] leading-[1.35] font-normal">ページが見つかりません</h1>
        <p className="mt-6 max-w-[36em] text-base leading-[1.9] text-ink-2">
          URLが変わったか、ページが削除された可能性があります。ホームから目的のページを探してください。
        </p>
        <Button asChild className="mt-8">
          <Link href="/">ホームへ戻る</Link>
        </Button>
      </div>
    </section>
  );
}
