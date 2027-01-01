import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/data-store";
import { LOCALES, localeHref } from "@/lib/i18n/config";
import { postLocale } from "@/lib/posts/queries";
import { hreflangs, postHreflangs, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts: Awaited<ReturnType<typeof listPosts>> = [];
  try {
    posts = await listPosts(true);
  } catch {
    posts = [];
  }

  const entries: MetadataRoute.Sitemap = [];
  const staticPaths = ["/", "/blog"];

  for (const locale of LOCALES) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE_URL}${localeHref(path, locale)}`,
        changeFrequency: "weekly",
        priority: path === "/" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(hreflangs(path)).map(([code, href]) => [code, `${SITE_URL}${href}`]),
          ),
        },
      });
    }

    for (const post of posts.filter((p) => postLocale(p) === locale)) {
      const path = `/blog/${post.slug}`;
      entries.push({
        url: `${SITE_URL}${localeHref(path, locale)}`,
        lastModified: new Date(post.updatedAt || post.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(postHreflangs(post, posts)).map(([code, href]) => [
              code,
              `${SITE_URL}${href}`,
            ]),
          ),
        },
      });
    }
  }

  return entries;
}
