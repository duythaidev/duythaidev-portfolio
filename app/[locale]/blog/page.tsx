import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/aeline/footer";
import { AelineMotion } from "@/components/aeline/motion";
import { Navbar } from "@/components/aeline/navbar";
import { readingMinutes } from "@/components/blog/post-body";
import { listPosts } from "@/lib/data-store";
import { isLocale, type Locale, localeHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { OG_IMAGE, SITE_NAME, SITE_URL, serializeJsonLd } from "@/lib/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const query = await searchParams;
  const filtered = Boolean(query.q?.trim() || query.category?.trim());
  const dict = getDictionary(locale).blog;
  const canonical = localeHref("/blog", locale);

  return {
    title: dict.eyebrow,
    description: dict.description,
    alternates: {
      canonical,
      languages: { en: "/blog", vi: "/vi/blog", "x-default": "/blog" },
    },
    robots: filtered
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: locale === "vi" ? "vi_VN" : "en_US",
      url: canonical,
      siteName: SITE_NAME,
      title: `${dict.eyebrow} | duythaidev`,
      description: dict.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.eyebrow} | duythaidev`,
      description: dict.description,
      images: [OG_IMAGE.url],
    },
  };
}

const PAGE_SIZE = 8;

export default async function BlogPage({ params, searchParams: searchParamsPromise }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l: Locale = locale;
  const t = getDictionary(l).blog;
  const searchParams = await searchParamsPromise;
  const query = (searchParams.q ?? "").trim().toLowerCase();
  const category = (searchParams.category ?? "").trim();
  const all = (await listPosts(true)).filter((p) => (p.lang ?? "en") === l);
  const categories = [...new Set(all.map((p) => p.category))].sort();

  let posts = all.filter((post) => {
    const matchesCategory = !category || post.category === category;
    const haystack = [post.title, post.excerpt, post.category, ...post.tags]
      .join(" ")
      .toLowerCase();
    return matchesCategory && (!query || haystack.includes(query));
  });

  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number(searchParams.page) || 1), totalPages);
  posts = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const pageHref = (n: number) => {
    const sp = new URLSearchParams();
    if (query) sp.set("q", query);
    if (category) sp.set("category", category);
    if (n > 1) sp.set("page", String(n));
    const s = sp.toString();
    const base = localeHref("/blog", l);
    return s ? `${base}?${s}` : base;
  };

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}${localeHref("/blog", l)}`,
    name: `${t.eyebrow} | duythaidev`,
    description: t.description,
    inLanguage: l,
    author: { "@type": "Person", name: "Nguyen Duy Thai", url: SITE_URL },
    blogPost: all.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}${localeHref(`/blog/${p.slug}`, l)}`,
      datePublished: p.publishedAt,
      dateModified: p.updatedAt,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogJsonLd) }}
      />
      <AelineMotion />
      <Navbar solid locale={l} />
      <main className="min-h-screen bg-white pt-[76px]">
        <div className="shell section-y">
          <div data-reveal>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="display mt-5 max-w-[38rem] text-[clamp(2rem,4.4vw,3.25rem)]">
              {t.title}
            </h1>
            <p className="mt-5 max-w-[36rem] text-[0.9375rem] leading-relaxed text-[#585858]">
              {t.intro}
            </p>
          </div>

          <form
            data-reveal
            action={localeHref("/blog", l)}
            method="get"
            className="mt-10 flex flex-wrap gap-3 border-b border-[#efeff2] pb-6"
          >
            <input
              name="q"
              defaultValue={query}
              placeholder={t.searchPlaceholder}
              className="h-11 min-w-[220px] flex-1 rounded-full bg-[#f2f2f2] px-5 text-[13px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
            />
            <select
              name="category"
              defaultValue={category}
              className="h-11 rounded-full border border-[#efeff2] bg-white px-5 text-[12px] text-[#585858] outline-none focus:border-[#050505]"
            >
              <option value="">{t.allCategories}</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="mono-label rounded-full bg-[#050505] px-6 text-[10px] text-white"
            >
              {t.search}
            </button>
          </form>

          {posts.length === 0 ? (
            <div className="mt-12 rounded-[28px] border border-[#efeff2] p-8">
              <p className="text-[13.5px] text-[#585858]">
                {all.length === 0 ? t.emptyNoPosts : t.emptyNoMatch}
              </p>
            </div>
          ) : (
            <ol className="mt-4 divide-y divide-[#efeff2]">
              {posts.map((post) => (
                <li key={post.slug} data-reveal="scale">
                  <Link
                    href={localeHref(`/blog/${post.slug}`, l)}
                    className="group grid gap-4 py-7 md:grid-cols-[190px_1fr_auto] md:items-start md:gap-8"
                  >
                    {post.coverImage ? (
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="aspect-[16/10] w-full rounded-2xl border border-[#efeff2] object-cover"
                      />
                    ) : (
                      <span className="mono-label text-[10px] text-[#a0a0a0]">
                        {post.publishedAt}
                      </span>
                    )}
                    <span>
                      <span className="flex flex-wrap items-center gap-2">
                        {post.pinned && (
                          <span className="rounded-full bg-[#d6fd70] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#050505]">
                            {t.pinned}
                          </span>
                        )}
                        <span className="mono-label text-[10px] text-[#8a8a8a]">
                          {post.category}
                        </span>
                      </span>
                      <span className="display-sm mt-2 block text-[1.25rem] group-hover:underline group-hover:underline-offset-4">
                        {post.title}
                      </span>
                      <span className="mt-2 block text-[13.5px] leading-relaxed text-[#585858]">
                        {post.excerpt}
                      </span>
                      <span className="mono-label mt-3 block text-[9.5px] text-[#8a8a8a]">
                        {post.publishedAt} /{" "}
                        {t.minRead.replace("{minutes}", String(readingMinutes(post.body)))}
                        {post.tags.length > 0 && ` / ${post.tags.join(" / ")}`}
                      </span>
                    </span>
                    <span className="mono-label text-[10px] text-[#8a8a8a] transition-transform group-hover:translate-x-1">
                      {t.read} →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}

          {totalPages > 1 && (
            <nav className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={pageHref(n)}
                  className={`grid size-9 place-items-center rounded-full font-mono text-[11px] ${
                    n === page
                      ? "bg-[#d6fd70] text-[#050505]"
                      : "border border-[#efeff2] text-[#585858]"
                  }`}
                >
                  {n}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </main>
      <Footer locale={l} />
    </>
  );
}
