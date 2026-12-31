import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/aeline/footer";
import { AelineMotion } from "@/components/aeline/motion";
import { Navbar } from "@/components/aeline/navbar";
import { readingMinutes } from "@/components/blog/post-body";
import { listPosts } from "@/lib/data-store";
import { OG_IMAGE, SITE_NAME, SITE_URL, serializeJsonLd } from "@/lib/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
};

const BLOG_DESCRIPTION =
  "Deep dives, field notes and case studies on distributed systems and product engineering.";

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const filtered = Boolean(params.q?.trim() || params.category?.trim());
  const canonical = page > 1 ? `/blog?page=${page}` : "/blog";

  return {
    title: "Writing",
    description: BLOG_DESCRIPTION,
    alternates: { canonical },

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
      locale: "en_US",
      url: canonical,
      siteName: SITE_NAME,
      title: "Writing | duythaidev",
      description: BLOG_DESCRIPTION,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: "Writing | duythaidev",
      description: BLOG_DESCRIPTION,
      images: [OG_IMAGE.url],
    },
  };
}

const PAGE_SIZE = 8;

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const category = (params.category ?? "").trim();
  const all = await listPosts(true);
  const categories = [...new Set(all.map((p) => p.category))].sort();

  let posts = all.filter((post) => {
    const matchesCategory = !category || post.category === category;
    const haystack = [post.title, post.excerpt, post.category, ...post.tags]
      .join(" ")
      .toLowerCase();
    return matchesCategory && (!query || haystack.includes(query));
  });

  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number(params.page) || 1), totalPages);
  posts = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const pageHref = (n: number) => {
    const sp = new URLSearchParams();
    if (query) sp.set("q", query);
    if (category) sp.set("category", category);
    if (n > 1) sp.set("page", String(n));
    const s = sp.toString();
    return s ? `/blog?${s}` : "/blog";
  };

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}/blog`,
    name: "Writing | duythaidev",
    description: BLOG_DESCRIPTION,
    inLanguage: "en",
    author: { "@type": "Person", name: "Nguyen Duy Thai", url: SITE_URL },
    blogPost: all.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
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
      <Navbar solid />
      <main className="min-h-screen bg-white pt-[76px]">
        <div className="shell section-y">
          <div data-reveal>
            <p className="eyebrow">Writing</p>
            <h1 className="display mt-5 max-w-[38rem] text-[clamp(2rem,4.4vw,3.25rem)]">
              Notes from inside the system
            </h1>
            <p className="mt-5 max-w-[36rem] text-[0.9375rem] leading-relaxed text-[#585858]">
              Deep dives, field notes and case studies. Written for people who have debugged a queue
              at 2am.
            </p>
          </div>

          <form
            data-reveal
            action="/blog"
            method="get"
            className="mt-10 flex flex-wrap gap-3 border-b border-[#efeff2] pb-6"
          >
            <input
              name="q"
              defaultValue={query}
              placeholder="Search writing…"
              className="h-11 min-w-[220px] flex-1 rounded-full bg-[#f2f2f2] px-5 text-[13px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
            />
            <select
              name="category"
              defaultValue={category}
              className="h-11 rounded-full border border-[#efeff2] bg-white px-5 text-[12px] text-[#585858] outline-none focus:border-[#050505]"
            >
              <option value="">All categories</option>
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
              Search
            </button>
          </form>

          {posts.length === 0 ? (
            <div className="mt-12 rounded-[28px] border border-[#efeff2] p-8">
              <p className="text-[13.5px] text-[#585858]">
                {all.length === 0
                  ? "Chưa có bài nào được xuất bản. Tạo bài trong /admin rồi đổi trạng thái sang published."
                  : "Không có bài nào khớp tìm kiếm này."}
              </p>
            </div>
          ) : (
            <ol className="mt-4 divide-y divide-[#efeff2]">
              {posts.map((post) => (
                <li key={post.slug} data-reveal="scale">
                  <Link
                    href={`/blog/${post.slug}`}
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
                            Pinned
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
                        {post.publishedAt} / {readingMinutes(post.body)} phút đọc
                        {post.tags.length > 0 && ` / ${post.tags.join(" / ")}`}
                      </span>
                    </span>
                    <span className="mono-label text-[10px] text-[#8a8a8a] transition-transform group-hover:translate-x-1">
                      Read →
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
      <Footer />
    </>
  );
}
