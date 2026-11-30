import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { SectionHead } from "@/components/site/Section";
import ContactBand from "@/components/site/ContactBand";
import AiTag from "@/components/site/AiTag";
import { photos } from "@/lib/photos";
import { services, vision } from "@/lib/site";
import { getProject, projects } from "@/lib/projects";

const workSlugs = [
  "rail-wheelset-ai-inspection",
  "municipal-visualization",
  "finance-loan-decision",
  "telecom-transmission-alarm",
  "gov-e-application",
];

const cards = [
  { href: "/about/", en: "Company", label: "会社概要", photo: photos.tokyo, alt: "東京の街並み" },
  { href: "/company/", en: "Offices", label: "拠点", photo: photos.hangzhou, alt: "杭州の街並み" },
  { href: "/career/", en: "Careers", label: "採用情報", photo: photos.meeting, alt: "打ち合わせの様子" },
];

export default function Home() {
  const works = workSlugs.map((s) => getProject(s)!);
  const featured = projects.find((x) => x.featured)!;

  return (
    <>
      {/* Hero: bright Tokyo, the company's message in the centre */}
      <section className="on-photo relative isolate grid min-h-[560px] overflow-hidden bg-ai-deep text-white md:min-h-[640px]">
        <Image src={photos.tokyoAerial} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
        <div className="photo-veil-hero absolute inset-0 -z-10" />
        <div className="photo-text self-center px-5 pt-[96px] pb-16 text-center md:pt-[120px] md:pb-24">
          <BlurFade delay={0.05} offset={12} duration={0.6}>
            <p lang="en" className="en text-[clamp(32px,7.4vw,96px)] leading-none">
              {vision.en}
            </p>
          </BlurFade>
          <BlurFade delay={0.2} offset={12} duration={0.6}>
            <h1 className="mt-5 text-[clamp(21px,2.8vw,36px)] leading-[1.5]">
              <span className="inline-block">人を提供する会社から、</span>
              <span className="inline-block">価値を提供する会社へ。</span>
            </h1>
            <p className="mx-auto mt-4 max-w-[33em] text-[clamp(15px,1.4vw,17px)] leading-[1.9] font-medium">
              {vision.body}
            </p>
          </BlurFade>
          <BlurFade delay={0.35} offset={12} duration={0.6}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild variant="inverse" size="lg">
                <Link href="/services/">事業を見る</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="border-white bg-transparent text-white hover:bg-white hover:text-primary"
              >
                <Link href="/projects/">実績を見る</Link>
              </Button>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Works */}
      <section>
        <div className="wrap grid gap-y-7 py-14 md:grid-cols-[220px_1fr] md:gap-x-10 md:py-[88px]">
          <div>
            <SectionHead en="Works" label="実績" />
            <Button asChild className="mt-6">
              <Link href="/projects/">一覧を見る</Link>
            </Button>
          </div>
          <ul className="border-b border-rule">
            {works.map((p) => (
              <li key={p.slug} className="border-t border-rule">
                <Link
                  href={`/projects/${p.slug}/`}
                  className="group grid grid-cols-[48px_1fr] gap-x-3 py-4 text-[15px] leading-[1.7] transition-colors hover:bg-ai-soft md:grid-cols-[64px_1fr] md:gap-x-4 md:px-3"
                >
                  <span className="text-[13px] leading-[2] font-bold text-ai">{p.industry}</span>
                  <span className="underline-offset-4 group-hover:underline">
                    {p.title}
                    {p.ai && <AiTag />}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured: AI × Robotics */}
      <section className="grid md:grid-cols-2" aria-labelledby="featured-title">
        <div className="relative min-h-[240px] overflow-hidden md:min-h-[460px]">
          <Image
            src={photos.train}
            alt="走行中の高速鉄道"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-mist px-5 py-12 md:px-14 md:py-[72px]">
          <p className="text-[13px] font-bold text-ai">注目の案件</p>
          <p lang="en" className="en mt-2 text-[clamp(40px,5vw,68px)] leading-none text-ai">
            AI × Robotics
          </p>
          <h2 id="featured-title" className="mt-5 text-[clamp(20px,2vw,26px)] leading-[1.5] text-ai-deep">
            {featured.title}
          </h2>
          <p className="mt-4 max-w-[32em] text-[15px] leading-[1.9] text-ink-2">{featured.excerpt}</p>
          <Button asChild className="mt-7 self-start">
            <Link href={`/projects/${featured.slug}/`}>案件の概要を見る</Link>
          </Button>
        </div>
      </section>

      {/* Services */}
      <section className="bg-pale text-center">
        <div className="wrap py-14 md:py-[88px]">
          <SectionHead en="Services" label="事業" />
          <ul className="mt-10 flex flex-wrap justify-center gap-3 md:mt-12 md:gap-5">
            {services.map((s) => (
              <li key={s.slug} className="w-[calc(50%-6px)] max-w-[164px] md:w-[184px] md:max-w-none">
                <Link
                  href={`/services/#${s.slug}`}
                  aria-label={s.title}
                  className="grid aspect-square place-items-center rounded-full border border-ai bg-white p-3 text-[13px] leading-[1.6] font-bold text-ai transition-colors hover:bg-ai hover:text-white md:text-[14px]"
                >
                  <span>
                    {s.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="mt-10 md:mt-12">
            <Link href="/services/">事業を見る</Link>
          </Button>
        </div>
      </section>

      {/* Company / Offices / Careers */}
      <section>
        <ul className="wrap grid gap-10 py-14 md:grid-cols-3 md:gap-6 md:py-[88px] lg:gap-10">
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group relative block pl-8 lg:pl-10">
                <SectionHead
                  as="h2"
                  en={c.en}
                  label={c.label}
                  className="absolute top-8 left-0 z-10 bg-white py-3 pr-5"
                />
                <span className="relative block aspect-[5/3] overflow-hidden md:aspect-[4/3] lg:aspect-[5/3]">
                  <Image
                    src={c.photo}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand />
    </>
  );
}
