import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/data-store";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts: Awaited<ReturnType<typeof listPosts>> = [];
  try {
    posts = await listPosts(true);
  } catch {
    posts = [];
  }

  const newest = posts[0];
  const blogUpdated = newest
    ? new Date(newest.updatedAt || newest.publishedAt)
    : new Date();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: blogUpdated,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...postEntries,
  ];
}
