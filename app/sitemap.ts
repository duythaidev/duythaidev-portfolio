import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/data-store";
import { LOCALES, localeHref } from "@/lib/i18n/config";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts: Awaited<ReturnType<typeof listPosts>> = [];
  try {
    posts = await listPosts(true);
  } catch {
    posts = [];
  }

  const staticPaths = ["/", "/blog"];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const path of staticPaths) {
      const url = `${SITE_URL}${localeHref(path, locale)}`;
      entries.push({
        url,
        lastModified: new Date(),
        changeFrequency: path === "/" ? "weekly" : "weekly",
        priority: path === "/" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((code) => [code, `${SITE_URL}${localeHref(path, code)}`]),
          ),
        },
      });
    }

    for (const post of posts.filter((p) => (p.lang ?? "en") === locale)) {
      const path = `/blog/${post.slug}`;
      entries.push({
        url: `${SITE_URL}${localeHref(path, locale)}`,
        lastModified: new Date(post.updatedAt || post.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((code) => [code, `${SITE_URL}${localeHref(path, code)}`]),
          ),
        },
      });
    }
  }

  return entries;
}
