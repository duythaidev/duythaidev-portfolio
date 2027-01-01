import type { Metadata } from "next";
import Link from "next/link";
import { extractToc, PostBody, readingMinutes } from "@/components/blog/post-body";
import { ShareButtons } from "@/components/blog/share-buttons";
import { Toc } from "@/components/blog/toc";
import { Footer } from "@/components/portfolio/footer";
import { PortfolioMotion } from "@/components/portfolio/motion";
import { Navbar } from "@/components/portfolio/navbar";
import { JsonLd } from "@/components/seo/json-ld";
import { getPost, listPosts } from "@/lib/data-store";
import { env } from "@/lib/env";
import { localeHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { parseLocale, requireLocale } from "@/lib/i18n/guards";
import { listPublishedPosts, requirePost } from "@/lib/posts/queries";
import { absoluteUrl, buildPostJsonLd, buildPostMetadata, optimizeCoverUrl } from "@/lib/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const parsed = parseLocale(locale);
  if (!parsed) return {};
  return buildPostMetadata(parsed, await getPost(slug), await listPosts(false));
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  const l = requireLocale(locale);
  const dict = getDictionary(l);
  const t = dict.blog;
  const p = dict.post;
  const post = await requirePost(slug, l);

  const all = await listPublishedPosts(l);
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
  const coverImage = optimizeCoverUrl(post.coverImage);

  return (
    <>
      <PortfolioMotion />
      <Navbar solid locale={l} email={env.EMAIL} />
      <main className="min-h-screen bg-white pt-[76px]">
        <JsonLd
          data={buildPostJsonLd(l, post, postUrl, coverImage, {
            home: p.breadcrumbHome,
            writing: p.breadcrumbWriting,
          })}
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

          <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12">
            <div className="min-w-0">
              <p className="eyebrow">{post.category}</p>
              <h1 className="display mt-4 max-w-[42rem] text-[clamp(1.9rem,4vw,3rem)] [letter-spacing:-0.03em]">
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
                  src={coverImage}
                  alt={post.title}
                  width={1200}
                  height={630}
                  className="mt-8 aspect-[1200/630] w-full rounded-[24px] border border-[#efeff2] object-cover"
                />
              )}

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
                <Toc items={toc} label={p.onThisPage} />
              </aside>
            )}
          </div>
        </article>
      </main>
      <Footer locale={l} email={env.EMAIL} />
    </>
  );
}
