import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import { CityClock } from "@/components/site/CityClock";
import { CityName } from "@/components/site/CityName";
import { EastAsiaMap } from "@/components/site/EastAsiaMap";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AiTag } from "@/components/site/AiTag";
import { SectionHead } from "@/components/site/SectionHead";
import { offices, services } from "@/lib/site";
import { getProject, getProjectDetail, projects } from "@/lib/projects";

const cityNotes = {
  tokyo: { clock: "日本時間", role: "本社", place: "東京都練馬区高松1-31-12" },
  hangzhou: { clock: "中国時間（時差1時間）", role: "開発拠点", place: "杭州立盛軟件開発有限公司" },
} as const;

const pickedSlugs = [
  "rail-wheelset-ai-inspection",
  "telecom-transmission-alarm",
  "finance-loan-decision",
  "gov-e-application",
  "telecom-prepaid-card",
  "finance-next-core",
  "gov-doc-mgmt",
  "broadcast-news-support",
];

export default function Home() {
  const [dev, ...others] = services;
  const featured = getProjectDetail("municipal-visualization")!;
  const picked = pickedSlugs.map((s) => getProject(s)!).filter(Boolean);

  return (
    <>
      {/* Hero: the two cities over a dotted map of East Asia */}
      <section className="relative overflow-hidden">
        <div className="wrap pt-12 pb-6 md:pt-20 md:pb-16">
          <BlurFade direction="up" offset={8} duration={0.5}>
            <h1 className="max-w-[15em] text-[clamp(30px,3.9vw,52px)] leading-[1.4] tracking-[0.01em]">
              東京と杭州、ふたつの拠点でひとつの開発チーム。
            </h1>
            <p className="mt-5 max-w-[34em] text-base leading-[1.9] text-ink-2">
              株式会社チャイナネットワークは1996年から、日本の設計力と杭州の開発力を組み合わせて、通信・金融・行政の基幹システムを作っています。
            </p>
          </BlurFade>

          {/* Phones: the map gets its own band above the stacked cities so the
              markers and line never sit on top of the city names */}
          <div aria-hidden="true" className="relative mt-8 h-[170px] overflow-hidden md:hidden">
            <div className="band-map">
              <EastAsiaMap arc="draw" arcWidth={0.7} />
            </div>
          </div>

          <div className="relative mt-4 grid border-t border-ink md:mt-[72px] md:grid-cols-2">
            <div className="hero-map hidden md:block">
              <EastAsiaMap arc="draw" />
            </div>
            {offices.map((o, i) => {
              const note = cityNotes[o.key];
              return (
                <BlurFade
                  key={o.key}
                  direction="up"
                  offset={8}
                  duration={0.5}
                  delay={0.15 + i * 0.1}
                  // Panels follow the map from md: Hangzhou (west) left, Tokyo (east) right
                  className={
                    o.key === "tokyo"
                      ? "relative z-10 pt-7 pb-10 md:order-2 md:border-l md:border-ink md:pl-6"
                      : "relative z-10 border-t border-ink pt-7 pb-10 md:order-1 md:border-t-0"
                  }
                >
                  <h2>
                    <CityName>{o.cityEn}</CityName>
                    <span className="sr-only">（{o.cityJa}）</span>
                  </h2>
                  <p className="mt-4 text-xl">
                    <CityClock timeZone={o.timeZone} />
                    <span className="ml-2 text-[13px] text-ink-2">{note.clock}</span>
                  </p>
                  <p className="mt-3 text-sm leading-[1.8] text-ink-2">
                    <b className="font-bold text-ink">{note.role}</b>　{note.place}
                    <br />
                    {o.established}設立
                  </p>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services: asymmetric tiles */}
      <section className="wrap py-16 md:py-32" aria-labelledby="home-services">
        <SectionHead id="home-services" title="事業" link={{ href: "/services/", label: "事業の詳細" }} />
        <div className="mt-10 grid gap-3 lg:grid-cols-[2fr_1fr_1fr]">
          <Link
            href="/services/"
            className="group relative flex flex-col justify-between gap-10 overflow-hidden rounded-[2px] bg-seiji p-7 text-white lg:row-span-2 lg:min-h-[452px]"
          >
            <span aria-hidden className="pointer-events-none absolute right-0 bottom-0 h-3/4 w-3/4">
              <DotPattern
                width={14}
                height={14}
                cr={1}
                className="text-white/15 [mask-image:radial-gradient(ellipse_at_bottom_right,#000_10%,transparent_70%)]"
              />
            </span>
            <h3 className="relative text-[clamp(26px,2.6vw,36px)] leading-[1.4] decoration-2 underline-offset-8 group-hover:underline">
              {dev.title}
            </h3>
            <div className="relative">
              <p className="max-w-[30em] text-[15px] leading-[1.9] text-white/85">
                要件定義から保守まで、ひとつのチームで担当します。通信・金融・行政の基幹系を中心に、C/C++・Java・Oracle から Python・Django まで。
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {dev.tags.slice(0, 6).map((t) => (
                  <li key={t} className="rounded-[2px] border border-white/50 px-2 py-1 font-display text-xs">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Link>
          {others.map((s, i) => (
            <Link
              key={s.slug}
              href="/services/"
              className={
                "group flex flex-col justify-between gap-6 rounded-[2px] bg-panel p-7 lg:min-h-[220px]" +
                (i === 2 ? " lg:col-span-2" : "")
              }
            >
              <h3 className="text-xl leading-[1.5] font-bold decoration-seiji decoration-2 underline-offset-6 group-hover:underline">
                {s.title}
              </h3>
              <p className="text-sm leading-[1.85] text-ink-2">{s.lead}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured project: the one dark band on the page */}
      <section className="on-dark relative overflow-hidden" aria-labelledby="home-featured">
        <span aria-hidden className="pointer-events-none absolute top-0 right-0 h-[80%] w-[70%] md:w-[55%]">
          <DotPattern
            width={18}
            height={18}
            cr={1}
            className="text-white/10 [mask-image:radial-gradient(ellipse_at_top_right,#000_0%,transparent_65%)]"
          />
        </span>
        <div className="wrap relative py-16 md:py-28">
          <SectionHead id="home-featured" title="最近の案件" link={{ href: `/projects/${featured.slug}/`, label: "案件の詳細" }} />
          <div className="mt-10 grid gap-8 border-t border-white/30 pt-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
            <div>
              <h3 className="text-[clamp(22px,2.2vw,30px)] leading-[1.5]">
                <Link href={`/projects/${featured.slug}/`} className="transition-colors hover:text-seiji-light">
                  {featured.title}
                </Link>
              </h3>
              <p className="mt-4 text-[13px] leading-[1.8] text-white/70">
                {featured.industry}　{featured.client}
                <br />
                {featured.period}
                <br />
                {featured.scale}
              </p>
            </div>
            <div>
              <div className="grid border-t border-white/15 md:grid-cols-3">
                {featured.evaluationModel!.axes.map((axis, i) => (
                  <div
                    key={axis.name}
                    className={
                      "border-b border-white/15 py-5 md:pr-4" + (i > 0 ? " md:border-l md:pl-4" : "")
                    }
                  >
                    <b className="block text-base text-seiji-light">{axis.name}</b>
                    <span className="mt-2 block text-[13px] leading-[1.8] text-white/70">
                      {axis.metrics.slice(0, 2).join("、")}など{axis.metrics.length}指標
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[15px] leading-[1.9] text-white/80">
                全国1,700以上の自治体を、オープンデータとWebクローリングで集めた定性データの両面から可視化しました。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Works list */}
      <section className="wrap py-16 md:py-32" aria-labelledby="home-works">
        <SectionHead id="home-works" title="実績" link={{ href: "/projects/", label: `実績${projects.length}件を見る` }} />
        <ul className="mt-10 grid border-t border-ink md:grid-cols-2 md:gap-x-8">
          {picked.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/projects/${p.slug}/`}
                className="group grid min-h-11 grid-cols-[3.5em_1fr] gap-3 py-4"
              >
                <span className="text-[13px] leading-[1.9] text-ink-2">{p.industry}</span>
                <span>
                  <span className="block leading-[1.6] decoration-seiji decoration-2 underline-offset-6 group-hover:underline">
                    {p.title}
                    {p.ai && <AiTag />}
                  </span>
                  <span className="mt-1 block text-[13px] text-ink-2">{p.client}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
