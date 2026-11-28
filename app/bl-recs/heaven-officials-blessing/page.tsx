import type { Metadata, Route } from "next";
import Link from "next/link";
import { BL_RECS_PATH, FINDER } from "@/lib/bl-recs";
import { getEditorialImage } from "@/lib/editorial-images";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/siteMetadata";

export const dynamic = "force-static";

const SLUG = "heaven-officials-blessing";
const PATH = `${BL_RECS_PATH}/${SLUG}/`;
const IMAGE_KEY = "heaven-officials-blessing";
const LANTERNS_IMAGE_KEY = "tgcf-three-thousand-lanterns";
const BRUSH_IMAGE_KEY = "tgcf-hualian-brush-blossoms";

const novel = {
  title: "Heaven Official's Blessing",
  originalTitle: "天官赐福",
  alias: "TGCF / Tian Guan Ci Fu",
  author: "Mo Xiang Tong Xiu",
  authorOriginal: "墨香铜臭",
  seoTitle: "Heaven Official's Blessing | Simple English Novel Profile",
  seoDescription:
    "A simple English guide to Heaven Official's Blessing: a story of gods, ghosts, and eight hundred years of love. Meet Xie Lian and Hua Cheng.",
  genres: ["Xianxia", "Chinese Mythology", "Devotion", "Mystery"],
  mood: "Gentle · Strong · Eight Hundred Years of Love",
  summary:
    "\u201CHeaven Official's Blessing, no taboo.\u201D This is a story that crosses eight hundred years. It is about holding on, about being saved, and about one person's true heart.",
  overview: [
    "Long ago, Xie Lian was the Crown Prince of Xianle. He was born with everything. At seventeen, he became a god. People called him the Crown Prince Who Pleases the Gods. Everyone loved him.",
    "Then he fell. He was banished two times. People turned away from him, laughed at him, and forgot him. For eight hundred years he picked up junk, slept in broken temples, and had almost no worshippers. He looked like a nobody.",
    "But his heart never changed. He was still gentle. He still believed in people. He still reached out to those who were hurting.",
    "Then he went up to heaven a third time. No one there respected him. They sent him back down to look into strange cases across the Three Realms.",
    "On the way, he met a young man in red. That was Hua Cheng, the Ghost King of the worst place in the world. Everyone in the Three Realms was afraid of him. But for eight hundred years, he only cared about one person. He was Xie Lian's most loyal believer. Again and again he came back from the darkness, just to find his prince.",
    "\u201CIf your dream is to save the world, then my dream is only you.\u201D",
    "The book has a fake heaven, strange murder cases, famous stories of old heroes, and memories that hurt the heart. It is not only a love story. It asks a hard question: after being hurt and betrayed, can a person still keep a good heart?",
    "Xie Lian is not a perfect saint. He gets lost. He feels pain. But he never gives up what he believes is right. His body is in the worst place, but his heart is in a land of peach blossoms.",
    "Hua Cheng is hot and stubborn. He gives all the love of his long life to one person. He makes flowers bloom over a whole city for Xie Lian. He lights three thousand lanterns for him. He always stands behind him and blocks all the knives and bad words of the world.",
    "After eight hundred years going around and around, the fallen god and the Ghost King meet again. One lantern. One red thread. From then on, one holds the umbrella, and one walks beside him.",
    "Of all the stories in the world, this one is rare: meeting you in this world is like meeting a flower in the rain.",
    "If you like gentle but strong xianxia stories, you should open Heaven Official's Blessing.",
  ],
  quotes: [
    {
      text: "Heaven Official's Blessing, no taboo.",
      original: "天官赐福，百无禁忌。",
    },
    {
      text: "If your dream is to save the world, then my dream is only you.",
      original: "如果你的梦想，是拯救苍生，那我的梦想，便唯你一人。",
    },
    {
      text: "What matters is you, not what you are.",
      original: "重点是你，而不是怎样的你。",
    },
    {
      text: "His body is in the worst place, but his heart is in a land of peach blossoms.",
      original: "身在无间，心在桃源。",
    },
    {
      text: "Meeting you in this world is like meeting a flower in the rain.",
      original: "世中逢尔，雨中逢花。",
    },
  ],
  readerHighlights: [
    "Eight hundred years of loyalty — one of danmei's most loved love stories.",
    "Gods, ghosts, and Chinese folk beliefs, all told in easy words.",
    "Fun talk and mystery cases mix with sad memories from long ago.",
    "A warm story about staying kind after the world is cruel to you.",
  ],
  translationNote:
    "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
  relatedLinks: [
    {
      href: "/lore/heaven-officials-blessing-merit-and-godhood/",
      label: "Lore Guide: Merit, Godhood, and Xie Lian",
      description:
        "Read our cultural analysis of the Chinese beliefs behind Heaven Official's Blessing.",
    },
    {
      href: "/bl-recs/xianxia-danmei-like-tgcf/",
      label: "3 BL Danmei Novels Like Heaven Official's Blessing",
      description:
        "Looking for similar centuries-long devotion and xianxia worlds?",
    },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const canonicalUrl = absoluteUrl(PATH);
  const ogAsset = await getEditorialImage(LANTERNS_IMAGE_KEY);
  const ogImageUrl = ogAsset?.ogUrl ?? DEFAULT_OG_IMAGE;

  return {
    title: {
      absolute: novel.seoTitle,
    },
    description: novel.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: novel.seoTitle,
      description: novel.seoDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogAsset?.alt || `${novel.title} (${novel.originalTitle})`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: novel.seoTitle,
      description: novel.seoDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function HeavenOfficialsBlessingProfilePage() {
  const canonicalUrl = absoluteUrl(PATH);
  const [asset, lanternsAsset, brushAsset] = await Promise.all([
    getEditorialImage(IMAGE_KEY),
    getEditorialImage(LANTERNS_IMAGE_KEY),
    getEditorialImage(BRUSH_IMAGE_KEY),
  ]);
  const isLandscape = (asset?.aspectRatio ?? 0) >= 1.3;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Book",
      name: novel.title,
      alternateName: [novel.originalTitle, novel.alias],
      author: {
        "@type": "Person",
        name: `${novel.author} (${novel.authorOriginal})`,
      },
      genre: ["BL", "Danmei", ...novel.genres],
      description: novel.summary,
      url: canonicalUrl,
      isPartOf: {
        "@type": "WebSite",
        name: SITE_NAME,
        url: absoluteUrl("/"),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        {
          "@type": "ListItem",
          position: 2,
          name: "BL Discovery",
          item: absoluteUrl(`${BL_RECS_PATH}/`),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: novel.title,
          item: canonicalUrl,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Editorial "PPT cover" effects: display type, feathered image blend, soft blobs */}
      <style>{`
        .bg-display {
          position: absolute; left: 0; right: 0; top: 40px; text-align: center;
          font-family: ui-sans-serif, system-ui, "Noto Sans SC", sans-serif;
          font-weight: 900; font-size: clamp(40px, 6.2vw, 100px);
          letter-spacing: .05em; text-transform: uppercase;
          color: transparent; -webkit-text-stroke: 1.5px rgba(156, 63, 93, .09);
          white-space: nowrap; pointer-events: none; user-select: none;
        }
        @media (max-width: 1024px) {
          .bg-display { white-space: normal; font-size: clamp(32px, 8.5vw, 64px); }
        }
        .img-feather {
          -webkit-mask-image:
            linear-gradient(to bottom, transparent 0%, #000 14%, #000 80%, transparent 100%),
            linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%);
          -webkit-mask-composite: source-in;
          mask-image:
            linear-gradient(to bottom, transparent 0%, #000 14%, #000 80%, transparent 100%),
            linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%);
          mask-composite: intersect;
        }
        .banner-fade {
          -webkit-mask-image: linear-gradient(to bottom, #000 62%, transparent 100%);
          mask-image: linear-gradient(to bottom, #000 62%, transparent 100%);
        }
        .glow-warm {
          filter: saturate(1.05) drop-shadow(0 26px 52px rgba(156, 63, 93, .22));
        }
        .hero-float { animation: heroFloat 7s ease-in-out infinite; }
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .card-lift { transition: transform .3s ease, box-shadow .3s ease; }
        .card-lift:hover {
          transform: translateY(-6px);
          box-shadow: 0 22px 48px rgba(156, 63, 93, .16);
        }
        .decor-blob {
          position: absolute; border-radius: 9999px;
          filter: blur(70px); pointer-events: none;
        }
      `}</style>

      <main className="page-shell relative overflow-hidden py-12 sm:py-16">
        {/* soft warm blobs behind everything */}
        <div className="decor-blob" style={{ width: "420px", height: "420px", background: "rgba(249,217,227,.5)", top: "-60px", right: "-80px" }} aria-hidden="true" />
        <div className="decor-blob" style={{ width: "360px", height: "360px", background: "rgba(255,233,201,.45)", bottom: "10%", left: "-100px" }} aria-hidden="true" />

        <div className="relative z-[1] mx-auto max-w-5xl">
          {/* Breadcrumb */}
          <nav className="text-sm text-brand-ink/50" aria-label="Breadcrumb">
            <Link href={"/" as Route} className="transition hover:text-brand-ink">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link
              href={`${BL_RECS_PATH}/` as Route}
              className="transition hover:text-brand-ink"
            >
              BL Discovery
            </Link>
            <span className="mx-2">/</span>
            <span className="text-brand-ink/80">{novel.title}</span>
          </nav>

          {/* Profile Header — PPT cover style */}
          <header className="relative mt-6">
            <div className="bg-display" aria-hidden="true">
              Heaven Official&rsquo;s Blessing
            </div>

            {asset && isLandscape && (
              <figure className="relative z-[1] mb-8 mx-auto max-w-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset.url}
                  alt={asset.alt}
                  width={asset.width}
                  height={asset.height}
                  className="banner-fade block h-auto w-full rounded-[28px] border border-[#f7c6d9]/70 object-cover"
                />
              </figure>
            )}

            <div
              className={
                asset && !isLandscape
                  ? "relative z-[1] grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.02fr_.98fr] lg:gap-14"
                  : "relative z-[1]"
              }
            >
              {asset && !isLandscape && (
                <figure className="hero-float order-first mx-auto w-full max-w-[300px] justify-self-center sm:max-w-[380px] lg:order-last lg:max-w-[440px] lg:justify-self-end">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.url}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    className="img-feather glow-warm block h-auto w-full max-w-full"
                  />
                </figure>
              )}

              <div className="rounded-[28px] border border-[#f7c6d9]/70 bg-white/80 p-7 shadow-[0_24px_70px_rgba(156,63,93,.13)] backdrop-blur-md sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#9c3f5d]">
                  Cross The Line · Novel Profile
                </p>

                <h1 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-[#2b1f2d] sm:text-4xl">
                  {novel.title}
                </h1>

                <p className="mt-2 text-base sm:text-lg text-brand-ink/65">
                  <span lang="zh">{novel.originalTitle}</span>
                  <span className="text-sm text-brand-ink/50">
                    {" "}
                    · Also known as {novel.alias}
                  </span>
                </p>

                <p className="mt-3 text-sm sm:text-base font-medium text-brand-ink/75">
                  By <span className="font-semibold text-[#2b1f2d]">{novel.author}</span>{" "}
                  <span className="text-brand-ink/55" lang="zh">
                    ({novel.authorOriginal})
                  </span>
                </p>

                <p className="mt-2 text-xs sm:text-sm font-medium text-[#9c3f5d]">
                  {novel.mood}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {novel.genres.map((genre) => (
                    <span
                      key={genre}
                      className="rounded-full border border-[#f1c5d2] bg-white px-3 py-0.5 text-xs font-medium text-[#9f6379]"
                    >
                      {genre}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-brand-ink/80">
                  {novel.summary}
                </p>

                <p className="mt-3 text-xs font-medium text-brand-ink/50">
                  This page uses short, easy English so the story is simple to follow.
                </p>
              </div>
            </div>
          </header>
        </div>
        <div className="mx-auto max-w-3xl">

          {/* Story Overview */}
          <section className="relative mt-14" aria-labelledby="about-novel-heading">
            <div className="bg-display" style={{ top: "-30px", fontSize: "clamp(28px, 4.4vw, 56px)" }} aria-hidden="true">
              Story Overview
            </div>
            <p className="relative text-xs font-bold uppercase tracking-[0.14em] text-brand-ink/50">
              Story Overview
            </p>
            <h2
              id="about-novel-heading"
              className="relative mt-2 font-serif text-2xl font-bold text-[#2b1f2d]"
            >
              What Is <em>{novel.title}</em> About?
            </h2>
            <div className="relative mt-4 space-y-4 text-base leading-relaxed text-brand-ink/80">
              {novel.overview.map((paragraph) => (
                <div key={paragraph} className="space-y-4">
                  <p>{paragraph}</p>
                  {lanternsAsset &&
                    paragraph.includes("three thousand lanterns") && (
                      <figure className="my-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={lanternsAsset.url}
                          alt={lanternsAsset.alt}
                          width={lanternsAsset.width}
                          height={lanternsAsset.height}
                          loading="lazy"
                          className="banner-fade block h-auto w-full rounded-[28px] border border-[#f7c6d9]/70 object-cover"
                        />
                        {lanternsAsset.caption && (
                          <figcaption className="px-5 pt-3 text-xs sm:text-sm leading-relaxed text-[#7d6f67]">
                            {lanternsAsset.caption}
                          </figcaption>
                        )}
                      </figure>
                    )}
                </div>
              ))}
            </div>
          </section>

          {/* Memorable Lines - 无边框羽化融合排版 */}
          <section
            aria-labelledby="quotes-heading"
            className="relative mt-20 mb-24 w-full flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20"
          >

            {/* 1. 左侧文字区 */}
            <div className="relative z-10 w-full md:w-[55%]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9c3f5d]">
                In Simple English
              </p>
              <h2 id="quotes-heading" className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#2b1f2d]">
                Memorable Lines, Made Easy
              </h2>

              {/* 精致的小分割线 */}
              <div className="my-7 h-px w-2/3 bg-gradient-to-r from-[#f7c6d9] to-transparent"></div>

              {/* 金句列表 */}
              <ul className="space-y-8 list-none p-0 m-0">
                {novel.quotes.map((quote, index) => (
                  <li key={quote.text} className="relative group">
                    <p className="font-serif text-lg sm:text-xl font-bold leading-relaxed text-[#2b1f2d]">
                      “{quote.text}”
                    </p>
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <p lang="zh" className="text-sm text-brand-ink/60">
                        {quote.original}
                      </p>
                      {/* 标记第二句为最爱 */}
                      {index === 1 && (
                        <span className="shrink-0 text-[10px] font-bold tracking-widest text-[#b59356] uppercase mt-1">
                          ★ Favourite
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. 右侧羽化图片区（使用异步获取的 brushAsset） */}
            <div className="relative w-full md:w-[45%] flex justify-center md:justify-end items-center z-0 pointer-events-none">
              {brushAsset && (
                <img
                  src={brushAsset.url}
                  alt={brushAsset.alt || "Xie Lian and Hua Cheng in the blossoms"}
                  className="img-feather glow-warm mix-blend-multiply w-full max-w-[420px] h-auto object-contain transition-transform duration-700 hover:scale-105"
                />
              )}
            </div>

          </section>


          {/* Reader Highlights */}
          <section className="mt-14" aria-labelledby="highlights-heading">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-ink/50">
              Reader Appeal
            </p>
            <h2
              id="highlights-heading"
              className="mt-2 font-serif text-2xl font-bold text-[#2b1f2d]"
            >
              Why This Story Stays With Readers
            </h2>
            <ul className="mt-5 grid list-none gap-3 p-0 m-0 sm:grid-cols-2">
              {novel.readerHighlights.map((item) => (
                <li
                  key={item}
                  className="card-lift rounded-2xl border border-[#f7c6d9]/70 bg-white/85 p-5 text-sm sm:text-base leading-relaxed text-brand-ink/80 shadow-[0_14px_40px_rgba(156,63,93,.10)]"
                >
                  <span className="mr-2 font-serif text-lg font-bold text-[#e98aa8]" aria-hidden="true">
                    ✦
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Translation Status & Reader Support CTA */}
          <section
            id="translation-interest"
            aria-labelledby="translation-interest-heading"
            className="mt-12 scroll-mt-24 rounded-3xl border border-card-border bg-card-bg p-6 shadow-[var(--card-shadow)] sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9c3f5d]">
              Translation Status &amp; Reader Interest
            </p>
            <h2
              id="translation-interest-heading"
              className="mt-2 font-serif text-2xl font-bold text-[#2b1f2d]"
            >
              Would you like to read this novel in English?
            </h2>

            <p className="mt-3 rounded-xl bg-brand-blush/35 px-4 py-3 text-sm leading-relaxed text-brand-ink/80">
              <strong className="text-[#2b1f2d]">Current status:</strong>{" "}
              {novel.translationNote}
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-brand-ink/75">
              This novel is not currently being translated on Cross The Line. If
              you&apos;re interested in an English translation, want to let us
              know you&apos;d like to see more coverage, or need help tracking
              down where to read an English edition, you can reach out or
              support our independent project.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={"/contact/" as Route}
                className="inline-flex items-center justify-center rounded-full bg-brand-pinkdeep px-5 py-2.5 text-sm font-bold text-brand-ink transition hover:bg-brand-pink no-underline"
              >
                Request / Ask About This Novel →
              </Link>
              <a
                href={FINDER.payUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-brand-pinkdeep bg-white px-5 py-2.5 text-sm font-bold text-brand-ink transition hover:bg-brand-blush no-underline"
              >
                Support on Ko-fi ({FINDER.price}) →
              </a>
            </div>

            <div className="mt-6 border-t border-card-border pt-4 text-xs leading-relaxed text-brand-ink/55 space-y-1.5">
              <p>
                <strong className="text-brand-ink/75">
                  Important note on support:
                </strong>{" "}
                Supporting Cross The Line on Ko-fi helps fund our independent
                editorial and translation work and lets us know which titles
                readers care about—it is{" "}
                <strong>
                  not a promise or contract for an immediate translation
                </strong>
                .
              </p>
              <p>
                For novels with official English licenses, we always encourage
                supporting the official publisher. If you would like to use our{" "}
                {FINDER.price} Novel Search Service to locate an English version,
                please email us first if you have any questions before donating.
              </p>
            </div>
          </section>

          {/* Related On-Site Links */}
          <section
            className="mt-12 pt-8 border-t border-[#f7c6d9]/50"
            aria-labelledby="related-reading-heading"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-ink/50">
              Related on Cross The Line
            </p>
            <h2
              id="related-reading-heading"
              className="mt-2 font-serif text-xl font-bold text-[#2b1f2d]"
            >
              Explore Related Guides &amp; Lists
            </h2>
            <ul className="mt-4 divide-y divide-card-border border-y border-card-border list-none p-0 m-0">
              {novel.relatedLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href as Route}
                    className="group flex items-center justify-between gap-4 py-4 transition hover:bg-brand-blush/25 no-underline"
                  >
                    <div className="min-w-0">
                      <span className="block font-serif text-base font-bold text-[#2b1f2d] group-hover:text-brand-pinkdeep transition-colors">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-brand-ink/65">
                        {item.description}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-base text-brand-ink/40 transition group-hover:translate-x-1 group-hover:text-brand-pinkdeep"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Footer Navigation */}
          <nav
            className="mt-12 pt-8 border-t border-[#f7c6d9]/40 flex flex-wrap items-center justify-between gap-4 text-sm"
            aria-label="Back to directory"
          >
            <Link
              href={`${BL_RECS_PATH}/#profiles` as Route}
              className="font-semibold text-brand-ink/70 hover:text-brand-pinkdeep transition-colors no-underline"
            >
              ← All Novel Profiles
            </Link>
            <div className="flex flex-wrap gap-5">
              <Link
                href={`${BL_RECS_PATH}/` as Route}
                className="font-semibold text-brand-ink/70 hover:text-brand-pinkdeep transition-colors no-underline"
              >
                BL Discovery Hub
              </Link>
              <Link
                href={"/novels/" as Route}
                className="font-semibold text-brand-ink/70 hover:text-brand-pinkdeep transition-colors no-underline"
              >
                Read Our Translations →
              </Link>
            </div>
          </nav>
        </div>
      </main>
    </>
  );
}