import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/site/PageHeader";
import { photos } from "@/lib/photos";

export default function NotFound() {
  return (
    <>
      <PageHeader
        en="Not Found"
        crumbs={[{ label: "ページが見つかりません" }]}
        title="ページが見つかりません"
        photo={photos.tokyoAerial}
      />
      <section>
        <div className="wrap py-14 md:py-[88px]">
          <p className="max-w-[36em] text-base leading-[1.9] text-ink-2">
            URLが変わったか、ページが削除された可能性があります。ホームから目的のページを探してください。
          </p>
          <Button asChild className="mt-8">
            <Link href="/">ホームへ戻る</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
