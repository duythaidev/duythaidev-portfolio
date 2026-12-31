import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/aeline/footer";
import { AelineMotion } from "@/components/aeline/motion";
import { Navbar } from "@/components/aeline/navbar";
import { extractToc, PostBody, readingMinutes } from "@/components/blog/post-body";
import { ShareButtons } from "@/components/blog/share-buttons";
import { getPost, listPosts } from "@/lib/data-store";
import { env } from "@/lib/env";
import { isLocale, type Locale, localeHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  absoluteUrl,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  serializeJsonLd,
} from "@/lib/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = await getPost(slug);
  const t = getDictionary(locale).blog;
  if (!post) return { title: t.notFoundTitle, robots: { index: false, follow: true } };
  const dict = getDictionary(locale);
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || SITE_DESCRIPTION;
  const url = localeHref(`/blog/${post.slug}`, locale);
  const image = post.coverImage ? absoluteUrl(post.coverImage) : absoluteUrl(OG_IMAGE.url);
  const isPublished = post.status === "published";

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `/blog/${post.slug}`,
        vi: `/vi/blog/${post.slug}`,
        "x-default": `/blog/${post.slug}`,
      },
    },
    keywords: post.tags,
    authors: [
      {
        name: post.authorName || "duythaidev",
        url: post.authorUrl || env.GITHUB_URL,
      },
    ],
    robots: isPublished
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        }
      : { index: false, follow: false },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.authorName || "duythaidev"],
      section: post.category,
      tags: post.tags,
      images: post.coverImage
        ? [{ url: image, alt: post.title }]
        : [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l: Locale = locale;
  const dict = getDictionary(l);
  const t = dict.blog;
  const p = dict.post;
  const post = await getPost(slug);
  if (
    !post ||
    (post.lang ?? "en") !== l ||
    (post.status !== "published" && process.env.NODE_ENV === "production")
  ) {
    notFound();
  }

  const all = (await listPosts(true)).filter((item) => (item.lang ?? "en") === l);
  const picked = (post.relatedPostIds ?? [])
    .map((id) => all.find((item) => item.slug === id))
    .filter((item): item is (typeof all)[number] => Boolean(item));
  const related = (
    picked.length
      ? picked
      : all.filter((item) => item.category === post.category && item.slug !== post.slug)
  ).slice(0, 3);
  const toc = extractToc(post.body);
  const minutes = readingMinutes(post.body);

  const postUrl = absoluteUrl(localeHref(`/blog/${post.slug}`, l));
  const coverImage = post.coverImage ? absoluteUrl(post.coverImage) : absoluteUrl(OG_IMAGE.url);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.seoDescription || post.excerpt,
        url: postUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        inLanguage: l,
        articleSection: post.category,
        keywords: post.tags.join(", "),
        image: [coverImage],
        author: {
          "@type": "Person",
          name: post.authorName || "duythaidev",
          url: post.authorUrl || env.GITHUB_URL,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/apple-icon.png"),
          },
        },
        isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/blog#blog` },
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${postUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: p.breadcrumbHome, item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: p.breadcrumbWriting,
            item: `${SITE_URL}${localeHref("/blog", l)}`,
          },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  };

  return (
    <>
      <AelineMotion />
      <Navbar solid locale={l} />
      <main className="min-h-screen bg-white pt-[76px]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />

        <article data-reveal className="shell section-y">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 mono-label text-[10px] text-[#8a8a8a]"
          >
            <Link href={localeHref("/", l)} className="hover:text-[#050505]">
              {p.breadcrumbHome}
            </Link>
            <span>/</span>
            <Link href={localeHref("/blog", l)} className="hover:text-[#050505]">
              {p.breadcrumbWriting}
            </Link>
            <span>/</span>
            <span className="truncate text-[#050505]">{post.category}</span>
          </nav>

          <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1fr)_190px]">
            <div className="min-w-0">
              <p className="eyebrow">{post.category}</p>
              <h1 className="display mt-4 max-w-[42rem] text-[clamp(1.9rem,4vw,3rem)]">
                {post.title}
              </h1>
              <p className="mt-4 text-[13.5px] leading-relaxed text-[#585858]">
                {post.seoDescription || post.excerpt}
              </p>
              <div className="mono-label mt-5 flex flex-wrap items-center gap-2 text-[9.5px] text-[#8a8a8a]">
                <span>{post.publishedAt}</span>
                <span>/</span>
                <span>{t.minRead.replace("{minutes}", String(minutes))}</span>
                {post.authorName && (
                  <>
                    <span>/</span>
                    {post.authorUrl ? (
                      <a
                        href={post.authorUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#050505]"
                      >
                        {post.authorName}
                      </a>
                    ) : (
                      <span>{post.authorName}</span>
                    )}
                  </>
                )}
              </div>
              {post.status === "draft" && (
                <p className="mono-label mt-3 text-[10px] text-[#ff3336]">{p.draftNotice}</p>
              )}

              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="mt-8 aspect-[16/9] w-full rounded-[28px] border border-[#efeff2] object-cover"
                />
              )}

              <div className="my-10 border-t border-[#efeff2]" />
              <PostBody body={post.body} />

              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#efeff2] pt-6">
                <ShareButtons title={post.title} slug={post.slug} locale={l} />
                <Link
                  href="/admin"
                  className="mono-label text-[9.5px] text-[#8a8a8a] hover:text-[#050505]"
                >
                  {p.edit} →
                </Link>
              </div>

              {related.length > 0 && (
                <section className="mt-16">
                  <p className="eyebrow">{p.related}</p>
                  <ul className="mt-5 divide-y divide-[#efeff2] border-y border-[#efeff2]">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={localeHref(`/blog/${item.slug}`, l)}
                          className="group flex gap-4 py-4"
                        >
                          <span className="mono-label text-[10px] text-[#a0a0a0]">
                            {item.publishedAt}
                          </span>
                          <span className="display-sm text-[1rem] group-hover:underline group-hover:underline-offset-4">
                            {item.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {toc.length > 0 && (
              <aside className="hidden self-start xl:sticky xl:top-28 xl:block">
                <p className="eyebrow">{p.onThisPage}</p>
                <ul className="mt-4 space-y-2 border-l border-[#efeff2]">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="mono-label block border-l-2 border-transparent pl-3 text-[9.5px] leading-relaxed text-[#8a8a8a] hover:border-[#050505] hover:text-[#050505]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </article>
      </main>
      <Footer locale={l} />
    </>
  );
}
