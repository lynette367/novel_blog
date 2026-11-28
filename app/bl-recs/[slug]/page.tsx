import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BL_RECS_PATH, FINDER } from "@/lib/bl-recs";
import { getEditorialImage, getEditorialImages } from "@/lib/editorial-images";
import {
  getNovelProfileBySlug,
  novelProfilePath,
  novelProfiles,
} from "@/lib/novel-profiles";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/siteMetadata";

export const dynamic = "force-static";
export const dynamicParams = false;

type PageParams = {
  slug: string;
};

export async function generateStaticParams(): Promise<PageParams[]> {
  return novelProfiles
    .filter((profile) => !profile.standalone)
    .map((profile) => ({ slug: profile.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = getNovelProfileBySlug(slug);

  if (!profile) {
    return {
      title: "Novel Profile Not Found",
      description: "The requested novel profile could not be located.",
    };
  }

  const canonicalUrl = absoluteUrl(`${novelProfilePath(profile.slug)}/`);
  const asset = profile.imageKey
    ? await getEditorialImage(profile.imageKey)
    : null;
  const ogImageUrl = asset?.ogUrl ?? DEFAULT_OG_IMAGE;

  const pageTitle = profile.seoTitle;
  const pageDescription = profile.seoDescription;

  return {
    title: {
      absolute: pageTitle,
    },
    description: pageDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: Boolean(profile.indexable),
      follow: true,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: asset?.alt || `${profile.title} (${profile.originalTitle})`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function NovelProfilePage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const profile = getNovelProfileBySlug(slug);

  if (!profile) {
    notFound();
  }

  const canonicalUrl = absoluteUrl(`${novelProfilePath(profile.slug)}/`);
  const asset = profile.imageKey
    ? await getEditorialImage(profile.imageKey)
    : null;
  const isLandscape = (asset?.aspectRatio ?? 0) >= 1.3;
  const hasEditorialArticle = Boolean(
    profile.editorialArticle && profile.editorialArticle.length > 0
  );
  const inlineImageKeys = (profile.editorialArticle ?? []).flatMap((block) => {
    if (block.type === "image") return [block.imageKey];
    if (block.type === "image-pair") return block.items.map((item) => item.imageKey);
    return [];
  });
  const inlineImages =
    inlineImageKeys.length > 0 ? await getEditorialImages(inlineImageKeys) : {};
  const tocItems = (profile.editorialArticle ?? [])
    .filter(
      (
        block
      ): block is Extract<
        NonNullable<typeof profile.editorialArticle>[number],
        { type: "h2" | "h3" }
      > => block.type === "h2" || block.type === "h3"
    )
    .map((block) => ({
      id: block.id,
      label: block.tocLabel ?? block.text,
      level: block.type,
    }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Book",
      name: profile.title,
      alternateName: [profile.originalTitle, ...(profile.alias ? [profile.alias] : [])],
      author: {
        "@type": "Person",
        name: `${profile.author} (${profile.authorOriginal})`,
      },
      genre: ["BL", "Danmei", ...profile.genres],
      description: profile.summary,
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
          name: profile.title,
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

      <main className="page-shell py-12 sm:py-16">
        <div className={hasEditorialArticle ? "mx-auto max-w-5xl" : "mx-auto max-w-3xl"}>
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
            <span className="text-brand-ink/80">{profile.title}</span>
          </nav>

          <div
            className={
              hasEditorialArticle
                ? "mt-8 grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-10 xl:gap-12 items-start"
                : undefined
            }
          >
            {/* Left Sidebar for expanded editorial articles */}
            {hasEditorialArticle && (
              <aside
                aria-label="Article navigation and novel details"
                className="order-2 lg:order-1 lg:sticky lg:top-24 border-t border-[#f7c6d9]/50 pt-8 lg:border-t-0 lg:pt-0 lg:border-r lg:border-[#f7c6d9]/50 lg:pr-7 space-y-7"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9c3f5d] mb-3">
                    On This Page
                  </p>
                  <nav aria-label="Table of contents">
                    <ul className="list-none p-0 m-0 space-y-2 text-sm">
                      {tocItems.map((item) => (
                        <li
                          key={item.id}
                          className={item.level === "h3" ? "pl-3.5" : undefined}
                        >
                          <a
                            href={`#${item.id}`}
                            className={`block leading-snug transition-colors no-underline hover:text-[#9c3f5d] ${
                              item.level === "h3"
                                ? "text-xs text-brand-ink/60"
                                : "font-serif text-brand-ink/85 font-medium"
                            }`}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                      <li className="pt-1 border-t border-[#f7c6d9]/40">
                        <a
                          href="#translation-interest"
                          className="block font-serif text-sm font-medium text-brand-ink/85 hover:text-[#9c3f5d] transition-colors no-underline"
                        >
                          Reader Support
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>

                <div className="border-t border-[#f7c6d9]/40 pt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9c3f5d] mb-3">
                    Quick Facts
                  </p>
                  <dl className="space-y-2 text-xs text-brand-ink/75 m-0">
                    <div>
                      <dt className="text-brand-ink/45 uppercase tracking-wider text-[10px] font-bold">
                        Original Title
                      </dt>
                      <dd className="m-0 mt-0.5 font-medium text-[#2b1f2d]" lang="zh">
                        {profile.originalTitle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-brand-ink/45 uppercase tracking-wider text-[10px] font-bold">
                        Author
                      </dt>
                      <dd className="m-0 mt-0.5 font-medium text-[#2b1f2d]">
                        {profile.author}{" "}
                        <span className="text-brand-ink/55" lang="zh">
                          ({profile.authorOriginal})
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-brand-ink/45 uppercase tracking-wider text-[10px] font-bold">
                        Genres
                      </dt>
                      <dd className="m-0 mt-0.5 leading-relaxed">
                        {profile.genres.join(" · ")}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="border-t border-[#f7c6d9]/40 pt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9c3f5d] mb-3">
                    Explore More
                  </p>
                  <ul className="list-none p-0 m-0 space-y-2 text-sm">
                    <li>
                      <Link
                        href={`${BL_RECS_PATH}/#profiles` as Route}
                        className="font-serif text-brand-ink/80 hover:text-[#9c3f5d] transition-colors no-underline"
                      >
                        All Novel Profiles →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={`${BL_RECS_PATH}/` as Route}
                        className="font-serif text-brand-ink/80 hover:text-[#9c3f5d] transition-colors no-underline"
                      >
                        BL Discovery Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={"/novels/" as Route}
                        className="font-serif text-brand-ink/80 hover:text-[#9c3f5d] transition-colors no-underline"
                      >
                        Novel Library →
                      </Link>
                    </li>
                  </ul>
                </div>
              </aside>
            )}

            <div className={hasEditorialArticle ? "order-1 lg:order-2 min-w-0" : undefined}>
              {/* Profile Header (Option A: adaptive hero layout by image aspectRatio) */}
              <header
                className={`${
                  hasEditorialArticle ? "" : "mt-8 "
                }pb-8 border-b border-[#f7c6d9]/60`}
              >
                {asset && isLandscape && (
                  <figure className="mb-7 mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#f7c6d9]/60 bg-[#fff9f2] shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={asset.url}
                      alt={asset.alt}
                      width={asset.width}
                      height={asset.height}
                      className="block h-auto w-full max-w-full object-cover"
                    />
                  </figure>
                )}

                <div
                  className={
                    asset && !isLandscape
                      ? "grid grid-cols-1 sm:grid-cols-[230px_1fr] gap-6 sm:gap-8 items-start"
                      : undefined
                  }
                >
                  {asset && !isLandscape && (
                    <figure className="mx-auto sm:mx-0 w-full max-w-[230px] overflow-hidden rounded-2xl border border-[#f7c6d9]/60 bg-[#fff9f2] shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset.url}
                        alt={asset.alt}
                        width={asset.width}
                        height={asset.height}
                        className="block h-auto w-full max-w-full object-cover"
                      />
                    </figure>
                  )}

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9c3f5d]">
                      Cross The Line · Novel Profile
                    </p>

                    <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2b1f2d] leading-tight">
                      {profile.h1Title ?? profile.title}
                    </h1>

                    <p className="mt-2 text-base sm:text-lg text-brand-ink/65">
                      <span lang="zh">{profile.originalTitle}</span>
                      {profile.alias ? (
                        <span className="text-sm text-brand-ink/50">
                          {" "}
                          · Also known as {profile.alias}
                        </span>
                      ) : null}
                    </p>

                    <p className="mt-3 text-sm sm:text-base font-medium text-brand-ink/75">
                      By <span className="font-semibold text-[#2b1f2d]">{profile.author}</span>{" "}
                      <span className="text-brand-ink/55" lang="zh">
                        ({profile.authorOriginal})
                      </span>
                    </p>

                    <p className="mt-2 text-xs sm:text-sm font-medium text-[#9c3f5d]">
                      {profile.mood}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {profile.genres.map((genre) => (
                        <span
                          key={genre}
                          className="rounded-full border border-[#f1c5d2] bg-white px-3 py-0.5 text-xs font-medium text-[#9f6379]"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>

                    {!hasEditorialArticle && (
                      <p className="mt-5 text-base sm:text-lg leading-relaxed text-brand-ink/80">
                        {profile.summary}
                      </p>
                    )}
                  </div>
                </div>
              </header>

              {/* Long-form editorial article OR standard profile overview */}
              {hasEditorialArticle && profile.editorialArticle ? (
                <article className="mt-8 space-y-5 text-base leading-[1.85] text-brand-ink/85">
                  {profile.editorialArticle.map((block, idx) => {
                    if (block.type === "h2") {
                      return (
                        <h2
                          key={block.id}
                          id={block.id}
                          className="scroll-mt-24 pt-6 font-serif text-2xl font-bold text-[#2b1f2d] leading-snug border-t border-[#f7c6d9]/40 first:border-t-0 first:pt-0"
                        >
                          {block.text}
                        </h2>
                      );
                    }
                    if (block.type === "h3") {
                      return (
                        <h3
                          key={block.id}
                          id={block.id}
                          className="scroll-mt-24 pt-3 font-serif text-xl font-bold text-[#9c3f5d] leading-snug"
                        >
                          {block.text}
                        </h3>
                      );
                    }
                    if (block.type === "image") {
                      const img = inlineImages[block.imageKey];
                      if (!img) return null;
                      const isPortraitImg = (img.aspectRatio ?? 1) < 1.1;
                      return (
                        <figure
                          key={`${block.imageKey}-${idx}`}
                          className={`my-7 overflow-hidden rounded-2xl border border-[#f7c6d9]/60 bg-[#fff9f2] shadow-xs ${
                            isPortraitImg ? "max-w-sm mx-auto" : ""
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.url}
                            alt={img.alt}
                            width={img.width}
                            height={img.height}
                            loading="lazy"
                            className="block h-auto w-full max-w-full object-cover"
                          />
                          {(block.caption ?? img.caption) && (
                            <figcaption className="border-t border-[#f7c6d9]/40 bg-[#fff9f2] px-5 py-3 text-xs sm:text-sm text-[#7d6f67] leading-relaxed">
                              {block.caption ?? img.caption}
                            </figcaption>
                          )}
                        </figure>
                      );
                    }
                    if (block.type === "image-pair") {
                      const pairItems = block.items
                        .map((item) => ({
                          item,
                          img: inlineImages[item.imageKey],
                        }))
                        .filter(
                          (
                            entry
                          ): entry is {
                            item: (typeof block.items)[number];
                            img: NonNullable<(typeof inlineImages)[string]>;
                          } => Boolean(entry.img)
                        );
                      if (pairItems.length === 0) return null;
                      return (
                        <div
                          key={`pair-${idx}`}
                          className="my-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-start"
                        >
                          {pairItems.map(({ item, img }) => (
                            <figure
                              key={item.imageKey}
                              className="overflow-hidden rounded-2xl border border-[#f7c6d9]/60 bg-[#fff9f2] shadow-xs"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={img.url}
                                alt={img.alt}
                                width={img.width}
                                height={img.height}
                                loading="lazy"
                                className="block h-auto w-full max-w-full object-cover"
                              />
                              {(item.caption ?? img.caption) && (
                                <figcaption className="border-t border-[#f7c6d9]/40 bg-[#fff9f2] px-4 py-2.5 text-xs text-[#7d6f67] leading-relaxed">
                                  {item.caption ?? img.caption}
                                </figcaption>
                              )}
                            </figure>
                          ))}
                        </div>
                      );
                    }
                    return <p key={idx}>{block.text}</p>;
                  })}
                </article>
              ) : (
                <>
                  {/* Overview */}
                  <section className="mt-10" aria-labelledby="about-novel-heading">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-ink/50">
                      Story Overview
                    </p>
                    <h2
                      id="about-novel-heading"
                      className="mt-2 font-serif text-2xl font-bold text-[#2b1f2d]"
                    >
                      What Is <em>{profile.title}</em> About?
                    </h2>
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-brand-ink/80">
                      {profile.overview.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>

                  {/* Reader Highlights */}
                  <section className="mt-10" aria-labelledby="highlights-heading">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-ink/50">
                      Reader Appeal
                    </p>
                    <h2
                      id="highlights-heading"
                      className="mt-2 font-serif text-2xl font-bold text-[#2b1f2d]"
                    >
                      Why Readers Look for This Story
                    </h2>
                    <ul className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-brand-ink/80 list-none p-0 m-0">
                      {profile.readerHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 border-l-2 border-[#f4a7b9] pl-4 py-0.5"
                        >
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </>
              )}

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
              {profile.translationNote}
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
                <strong>not a promise or contract for an immediate translation</strong>.
              </p>
              <p>
                For novels with official English licenses, we always encourage
                supporting the official publisher. If you would like to use our{" "}
                {FINDER.price} Novel Search Service to locate an English version,
                please email us first if you have any questions before donating.
              </p>
            </div>
          </section>

          {/* Optional Related On-Site Links */}
          {profile.relatedLinks && profile.relatedLinks.length > 0 && (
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
                {profile.relatedLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href as Route}
                      className="group flex items-center justify-between gap-4 py-4 transition hover:bg-brand-blush/25 no-underline"
                    >
                      <div className="min-w-0">
                        <span className="block font-serif text-base font-bold text-[#2b1f2d] group-hover:text-brand-pinkdeep transition-colors">
                          {item.label}
                        </span>
                        {item.description && (
                          <span className="mt-0.5 block text-sm text-brand-ink/65">
                            {item.description}
                          </span>
                        )}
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
          )}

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
          </div>
        </div>
      </main>
    </>
  );
}
